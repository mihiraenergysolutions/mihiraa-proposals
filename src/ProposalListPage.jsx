import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from './supabaseClient';
import './proposalList.css';

export default function ProposalListPage() {
  const navigate = useNavigate();

  // State
  const [proposals, setProposals] = useState([]);
  const [filteredProposals, setFilteredProposals] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [sortBy, setSortBy] = useState('created_at');
  const [sortOrder, setSortOrder] = useState('desc');
  const [filterType, setFilterType] = useState('all');
  const [filterProject, setFilterProject] = useState('all');
  const [viewMode, setViewMode] = useState('table'); // 'table' or 'cards'

  // Statistics
  const [stats, setStats] = useState({
    total: 0,
    boot: 0,
    turnkey: 0,
    totalCapacity: 0,
    totalValue: 0,
  });

  // Detect mobile on mount
  useEffect(() => {
    const isMobile = window.innerWidth < 768;
    setViewMode(isMobile ? 'cards' : 'table');
  }, []);

  // Load proposals on mount
  useEffect(() => {
    loadProposals();
  }, []);

  // Apply filters and search
  useEffect(() => {
    applyFilters();
  }, [proposals, searchTerm, sortBy, sortOrder, filterType, filterProject]);

  // Load all proposals
  const loadProposals = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('solar_proposals')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) throw error;

      setProposals(data || []);
      calculateStats(data || []);
    } catch (error) {
      console.error('Error loading proposals:', error);
      alert('Error loading proposals: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  // Calculate statistics
  const calculateStats = (data) => {
    const stats = {
      total: data.length,
      boot: data.filter((p) => p.proposal_type === 'BOOT').length,
      turnkey: data.filter((p) => p.proposal_type === 'Turnkey').length,
      totalCapacity: data.reduce(
        (sum, p) => sum + (Number(p.plant_capacity) || 0),
        0
      ),
      totalValue: data.reduce(
        (sum, p) => sum + (Number(p.project_cost) || 0),
        0
      ),
    };
    setStats(stats);
  };

  // Apply filters and search
  const applyFilters = () => {
    let filtered = [...proposals];

    // Search filter
    if (searchTerm) {
      const term = searchTerm.toLowerCase();
      filtered = filtered.filter(
        (p) =>
          (p.client_name || '').toLowerCase().includes(term) ||
          (p.city || '').toLowerCase().includes(term) ||
          (p.unique_proposal_id || '').toString().includes(term) ||
          (p.address || '').toLowerCase().includes(term)
      );
    }

    // Type filter
    if (filterType !== 'all') {
      filtered = filtered.filter((p) => p.proposal_type === filterType);
    }

    // Project type filter
    if (filterProject !== 'all') {
      filtered = filtered.filter((p) => p.project_type === filterProject);
    }

    // Sorting
    filtered.sort((a, b) => {
      let aVal, bVal;

      switch (sortBy) {
        case 'created_at':
          aVal = new Date(a.created_at);
          bVal = new Date(b.created_at);
          break;
        case 'client_name':
          aVal = (a.client_name || '').toLowerCase();
          bVal = (b.client_name || '').toLowerCase();
          break;
        case 'plant_capacity':
          aVal = Number(a.plant_capacity) || 0;
          bVal = Number(b.plant_capacity) || 0;
          break;
        case 'project_cost':
          aVal = Number(a.project_cost) || 0;
          bVal = Number(b.project_cost) || 0;
          break;
        case 'unique_proposal_id':
          aVal = Number(a.unique_proposal_id) || 0;
          bVal = Number(b.unique_proposal_id) || 0;
          break;
        default:
          aVal = a[sortBy];
          bVal = b[sortBy];
      }

      if (sortOrder === 'asc') {
        return aVal > bVal ? 1 : -1;
      } else {
        return aVal < bVal ? 1 : -1;
      }
    });

    setFilteredProposals(filtered);
  };

  // Delete proposal
  const handleDelete = async (id, uniqueId) => {
    if (
      !confirm(
        `Are you sure you want to delete proposal #${uniqueId}? This action cannot be undone.`
      )
    ) {
      return;
    }

    try {
      const { error } = await supabase
        .from('solar_proposals')
        .delete()
        .eq('id', id);

      if (error) throw error;

      alert('Proposal deleted successfully');
      loadProposals();
    } catch (error) {
      console.error('Error deleting proposal:', error);
      alert('Error deleting proposal: ' + error.message);
    }
  };

  // Format date
  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  };

  // Format currency
  const formatCurrency = (amount) => {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(amount);
  };

  if (loading) {
    return (
      <div className="loading-container" role="status" aria-live="polite">
        <div className="loading-spinner" aria-hidden="true"></div>
        <p>Loading proposals...</p>
      </div>
    );
  }

  return (
    <div className="proposal-list-container">
      {/* Header */}
      <header className="page-header">
        <div className="header-content">
          <h1 id="page-title">Solar Proposals Dashboard</h1>
          <p className="subtitle">
            Manage and track all your solar installation proposals
          </p>
        </div>
        <button
          className="btn-create"
          onClick={() => navigate('/create')}
          aria-label="Create new proposal"
        >
          <span aria-hidden="true">➕</span> Create New Proposal
        </button>
      </header>

      {/* Statistics Cards */}
      <section className="stats-section" aria-labelledby="stats-heading">
        <h2 id="stats-heading" className="sr-only">
          Statistics Overview
        </h2>
        <div className="stats-grid">
          <div
            className="stat-card"
            role="region"
            aria-label="Total proposals statistic"
          >
            <div className="stat-icon" aria-hidden="true">
              📊
            </div>
            <div className="stat-content">
              <div
                className="stat-value"
                aria-label={`${stats.total} total proposals`}
              >
                {stats.total}
              </div>
              <div className="stat-label">Total Proposals</div>
            </div>
          </div>

          <div
            className="stat-card"
            role="region"
            aria-label="BOOT projects statistic"
          >
            <div className="stat-icon" aria-hidden="true">
              🏭
            </div>
            <div className="stat-content">
              <div
                className="stat-value"
                aria-label={`${stats.boot} BOOT projects`}
              >
                {stats.boot}
              </div>
              <div className="stat-label">BOOT Projects</div>
            </div>
          </div>

          <div
            className="stat-card"
            role="region"
            aria-label="Turnkey projects statistic"
          >
            <div className="stat-icon" aria-hidden="true">
              🔧
            </div>
            <div className="stat-content">
              <div
                className="stat-value"
                aria-label={`${stats.turnkey} turnkey projects`}
              >
                {stats.turnkey}
              </div>
              <div className="stat-label">Turnkey Projects</div>
            </div>
          </div>

          <div
            className="stat-card"
            role="region"
            aria-label="Total capacity statistic"
          >
            <div className="stat-icon" aria-hidden="true">
              ⚡
            </div>
            <div className="stat-content">
              <div
                className="stat-value"
                aria-label={`${stats.totalCapacity.toFixed(
                  1
                )} kilowatts total capacity`}
              >
                {stats.totalCapacity.toFixed(1)} kW
              </div>
              <div className="stat-label">Total Capacity</div>
            </div>
          </div>

          <div
            className="stat-card"
            role="region"
            aria-label="Total value statistic"
          >
            <div className="stat-icon" aria-hidden="true">
              💰
            </div>
            <div className="stat-content">
              <div
                className="stat-value"
                aria-label={`Total value ${formatCurrency(stats.totalValue)}`}
              >
                {formatCurrency(stats.totalValue)}
              </div>
              <div className="stat-label">Total Value</div>
            </div>
          </div>
        </div>
      </section>

      {/* Filters and Search */}
      <section className="filter-section" aria-labelledby="filters-heading">
        <h2 id="filters-heading" className="sr-only">
          Search and Filter Options
        </h2>

        <div className="search-box">
          <label htmlFor="search-input" className="sr-only">
            Search proposals
          </label>
          <span className="search-icon" aria-hidden="true">
            🔍
          </span>
          <input
            id="search-input"
            type="search"
            placeholder="Search by client name, city, proposal ID..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input"
            aria-describedby="search-description"
          />
          <span id="search-description" className="sr-only">
            Search across client names, cities, and proposal IDs
          </span>
          {searchTerm && (
            <button
              className="clear-search"
              onClick={() => setSearchTerm('')}
              aria-label="Clear search"
            >
              ✕
            </button>
          )}
        </div>

        <div className="filter-controls">
          <label htmlFor="filter-type" className="sr-only">
            Filter by proposal type
          </label>
          <select
            id="filter-type"
            value={filterType}
            onChange={(e) => setFilterType(e.target.value)}
            className="filter-select"
            aria-label="Filter by proposal type"
          >
            <option value="all">All Types</option>
            <option value="BOOT">BOOT Only</option>
            <option value="Turnkey">Turnkey Only</option>
          </select>

          <label htmlFor="filter-project" className="sr-only">
            Filter by project type
          </label>
          <select
            id="filter-project"
            value={filterProject}
            onChange={(e) => setFilterProject(e.target.value)}
            className="filter-select"
            aria-label="Filter by project type"
          >
            <option value="all">All Projects</option>
            <option value="residential">Residential</option>
            <option value="commercial">Commercial</option>
          </select>

          <label htmlFor="sort-by" className="sr-only">
            Sort by
          </label>
          <select
            id="sort-by"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="filter-select"
            aria-label="Sort proposals by"
          >
            <option value="created_at">Date Created</option>
            <option value="unique_proposal_id">Proposal ID</option>
            <option value="client_name">Client Name</option>
            <option value="plant_capacity">Capacity</option>
            <option value="project_cost">Cost</option>
          </select>

          <button
            className="sort-order-btn"
            onClick={() => setSortOrder(sortOrder === 'asc' ? 'desc' : 'asc')}
            aria-label={`Sort order: ${
              sortOrder === 'asc' ? 'Ascending' : 'Descending'
            }. Click to toggle.`}
            title={sortOrder === 'asc' ? 'Ascending' : 'Descending'}
          >
            {sortOrder === 'asc' ? '↑' : '↓'}
          </button>

          <button
            className="btn-refresh"
            onClick={loadProposals}
            aria-label="Refresh proposal list"
            title="Refresh"
          >
            🔄
          </button>

          <button
            className="view-toggle-btn"
            onClick={() =>
              setViewMode(viewMode === 'table' ? 'cards' : 'table')
            }
            aria-label={`Switch to ${
              viewMode === 'table' ? 'card' : 'table'
            } view`}
            title={`Switch to ${viewMode === 'table' ? 'card' : 'table'} view`}
          >
            {viewMode === 'table' ? '📱' : '📊'}
          </button>
        </div>
      </section>

      {/* Results Count */}
      <div className="results-info" role="status" aria-live="polite">
        Showing <strong>{filteredProposals.length}</strong> of{' '}
        <strong>{proposals.length}</strong> proposals
      </div>

      {/* Proposals Display */}
      {filteredProposals.length === 0 ? (
        <div className="empty-state" role="status">
          <div className="empty-icon" aria-hidden="true">
            📋
          </div>
          <h3>No proposals found</h3>
          <p>
            {searchTerm || filterType !== 'all' || filterProject !== 'all'
              ? 'Try adjusting your filters or search term'
              : 'Create your first proposal to get started'}
          </p>
          {!searchTerm && filterType === 'all' && filterProject === 'all' && (
            <button className="btn-create" onClick={() => navigate('/create')}>
              <span aria-hidden="true">➕</span> Create First Proposal
            </button>
          )}
        </div>
      ) : viewMode === 'cards' ? (
        /* Card View - Mobile Friendly */
        <div
          className="cards-container"
          role="list"
          aria-label="Proposals list in card view"
        >
          {filteredProposals.map((proposal) => (
            <article
              key={proposal.id}
              className="proposal-card"
              role="listitem"
              aria-label={`Proposal ${proposal.unique_proposal_id} for ${
                proposal.client_name || 'N/A'
              }`}
            >
              <div className="card-header">
                <div className="card-id-row">
                  <span className="proposal-id">
                    #{proposal.unique_proposal_id}
                  </span>
                  <span
                    className={`badge badge-${proposal.proposal_type?.toLowerCase()}`}
                  >
                    {proposal.proposal_type || 'N/A'}
                  </span>
                </div>
                <h3 className="card-client-name">
                  {proposal.client_name || 'Unnamed Client'}
                </h3>
              </div>

              <div className="card-body">
                <div className="card-info-row">
                  <span className="info-label">Location:</span>
                  <span className="info-value">{proposal.city || 'N/A'}</span>
                </div>
                <div className="card-info-row">
                  <span className="info-label">Project Type:</span>
                  <span className="info-value">
                    <span aria-hidden="true">
                      {proposal.project_type === 'residential' ? '🏠' : '🏢'}
                    </span>{' '}
                    {proposal.project_type || 'N/A'}
                  </span>
                </div>
                <div className="card-info-row">
                  <span className="info-label">Capacity:</span>
                  <span className="info-value">
                    <strong>{proposal.plant_capacity} kW</strong>
                  </span>
                </div>
                <div className="card-info-row">
                  <span className="info-label">Cost:</span>
                  <span className="info-value">
                    <strong>
                      {formatCurrency(proposal.project_cost || 0)}
                    </strong>
                  </span>
                </div>
                <div className="card-info-row">
                  <span className="info-label">Created:</span>
                  <span className="info-value">
                    {formatDate(proposal.created_at)}
                  </span>
                </div>
              </div>

              <div className="card-actions">
                <button
                  className="btn-action btn-view"
                  onClick={() =>
                    navigate(`/proposal/${proposal.unique_proposal_id}`)
                  }
                  aria-label={`View proposal ${proposal.unique_proposal_id}`}
                >
                  <span aria-hidden="true">👁️</span> View
                </button>
                <button
                  className="btn-action btn-edit"
                  onClick={() =>
                    navigate(`/edit/${proposal.unique_proposal_id}`)
                  }
                  aria-label={`Edit proposal ${proposal.unique_proposal_id}`}
                >
                  <span aria-hidden="true">✏️</span> Edit
                </button>
                <button
                  className="btn-action btn-delete"
                  onClick={() =>
                    handleDelete(proposal.id, proposal.unique_proposal_id)
                  }
                  aria-label={`Delete proposal ${proposal.unique_proposal_id}`}
                >
                  <span aria-hidden="true">🗑️</span> Delete
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        /* Table View - Desktop */
        <div
          className="table-container"
          role="region"
          aria-label="Proposals table"
          tabIndex="0"
        >
          <table className="proposals-table">
            <thead>
              <tr>
                <th scope="col">ID</th>
                <th scope="col">Client Name</th>
                <th scope="col">Location</th>
                <th scope="col">Type</th>
                <th scope="col">Project</th>
                <th scope="col">Capacity</th>
                <th scope="col">Cost</th>
                <th scope="col">Created</th>
                <th scope="col">Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredProposals.map((proposal) => (
                <tr key={proposal.id}>
                  <td data-label="ID">
                    <span className="proposal-id">
                      #{proposal.unique_proposal_id}
                    </span>
                  </td>
                  <td data-label="Client Name">
                    <div className="client-info">
                      <span className="client-name">
                        {proposal.client_name || 'N/A'}
                      </span>
                    </div>
                  </td>
                  <td data-label="Location">{proposal.city || 'N/A'}</td>
                  <td data-label="Type">
                    <span
                      className={`badge badge-${proposal.proposal_type?.toLowerCase()}`}
                    >
                      {proposal.proposal_type || 'N/A'}
                    </span>
                  </td>
                  <td data-label="Project">
                    <span className="project-type">
                      <span aria-hidden="true">
                        {proposal.project_type === 'residential' ? '🏠' : '🏢'}
                      </span>{' '}
                      {proposal.project_type || 'N/A'}
                    </span>
                  </td>
                  <td data-label="Capacity">
                    <strong>{proposal.plant_capacity} kW</strong>
                  </td>
                  <td data-label="Cost">
                    {formatCurrency(proposal.project_cost || 0)}
                  </td>
                  <td data-label="Created">
                    {formatDate(proposal.created_at)}
                  </td>
                  <td data-label="Actions">
                    <div className="action-buttons">
                      <button
                        className="btn-action btn-view"
                        onClick={() =>
                          navigate(`/proposal/${proposal.unique_proposal_id}`)
                        }
                        aria-label={`View proposal ${proposal.unique_proposal_id}`}
                        title="View Proposal"
                      >
                        <span aria-hidden="true">👁️</span>
                      </button>
                      <button
                        className="btn-action btn-edit"
                        onClick={() =>
                          navigate(`/edit/${proposal.unique_proposal_id}`)
                        }
                        aria-label={`Edit proposal ${proposal.unique_proposal_id}`}
                        title="Edit Proposal"
                      >
                        <span aria-hidden="true">✏️</span>
                      </button>
                      <button
                        className="btn-action btn-delete"
                        onClick={() =>
                          handleDelete(proposal.id, proposal.unique_proposal_id)
                        }
                        aria-label={`Delete proposal ${proposal.unique_proposal_id}`}
                        title="Delete Proposal"
                      >
                        <span aria-hidden="true">🗑️</span>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
