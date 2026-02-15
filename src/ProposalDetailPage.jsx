import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { supabase } from './supabaseClient';
import { ProposalPDFGenerator } from './pdfGenerator';
import './proposalDetail.css';

export default function ProposalDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [proposal, setProposal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [isGeneratingPDF, setIsGeneratingPDF] = useState(false);

  // Load proposal data
  useEffect(() => {
    loadProposal();
  }, [id]);

  const loadProposal = async () => {
    try {
      setLoading(true);
      const { data, error } = await supabase
        .from('solar_proposals')
        .select('*')
        .eq('unique_proposal_id', id)
        .single();

      if (error) throw error;
      setProposal(data);
    } catch (error) {
      console.error('Error loading proposal:', error);
      alert('Error loading proposal: ' + error.message);
    } finally {
      setLoading(false);
    }
  };

  const handleEdit = () => {
    navigate(`/edit/${id}`);
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    if (!proposal) {
      alert('Proposal data not loaded');
      return;
    }

    setIsGeneratingPDF(true);

    try {
      // Create PDF generator instance
      const pdfGenerator = new ProposalPDFGenerator(proposal);

      // Generate PDF
      await pdfGenerator.generate();

      // Save PDF with custom filename
      const clientName = proposal.client_name || 'Client';
      const sanitizedName = clientName.replace(/[^a-z0-9]/gi, '_');
      const fileName = `Proposal_${sanitizedName}_${proposal.unique_proposal_id}.pdf`;

      pdfGenerator.save(fileName);
    } catch (error) {
      console.error('Error generating PDF:', error);
      alert('Error generating PDF. Please try again or contact support.');
    } finally {
      setIsGeneratingPDF(false);
    }
  };

  if (loading) {
    return (
      <div className="loading-container">
        <div className="loading-spinner"></div>
        <p>Loading proposal...</p>
      </div>
    );
  }

  if (!proposal) {
    return (
      <div className="error-container">
        <h2>Proposal not found</h2>
        <button onClick={() => navigate('/')}>Go Back</button>
      </div>
    );
  }

  // Calculate values
  const panelWatt =
    proposal.panel_type === 'custom'
      ? Number(proposal.custom_panel)
      : Number(proposal.panel_type);

  const currentDate = new Date().toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const proposerData = {
    'Teja Prakash': '+91 9573065732',
    'Bharath Kumar': '+91 72074 28288',
    Surya: '+91 96660 980980',
    'Pavanesh Addala': '+91 8886325249',
    Akshith: '+91 70135 38959',
  };

  const proposerPhone =
    proposal.selected_proposer === 'Other'
      ? proposal.custom_proposer_phone
      : proposerData[proposal.selected_proposer];

  const proposerName =
    proposal.selected_proposer === 'Other'
      ? proposal.custom_proposer_name
      : proposal.selected_proposer;

  return (
    <div className="proposal-detail-wrapper">
      {/* Action Bar - Hidden in print */}
      <div className="action-bar no-print">
        <div className="action-left">
          <button onClick={() => navigate('/')} className="btn-back">
            ← Back to Home
          </button>
        </div>
        <div className="action-right">
          <button onClick={handleEdit} className="btn-edit">
            ✏️ Edit Proposal
          </button>
          <button onClick={handlePrint} className="btn-print">
            🖨️ Print
          </button>
          <button
            onClick={handleDownloadPDF}
            className="btn-download"
            disabled={isGeneratingPDF}
          >
            {isGeneratingPDF ? '⏳ Generating...' : '📄 Download PDF'}
          </button>
        </div>
      </div>

      {/* Proposal Document */}
      <div className="proposal-document">
        {/* Header */}
        <div className="proposal-header">
          <div className="logo-section">
            <div className="logo-placeholder">
              {/* Replace with actual logo */}
              <div className="logo-text">MIHIRAA</div>
              <div className="logo-subtitle">ENERGY SOLUTIONS PVT.LTD</div>
            </div>
          </div>
          <div className="header-info">
            <div className="proposal-code">
              Proposal Code: VTZ{proposal.unique_proposal_id}
            </div>
            <div className="contact-info">info@mihiraenergysolutions.com</div>
            <div className="contact-info">www.mihiraenergysolutions.com</div>
          </div>
        </div>

        <div className="header-divider"></div>

        <div className="date-section">Date: {currentDate}</div>

        {/* Title */}
        <h1 className="proposal-title">
          SOLAR PLANT INSTALLATION PROPOSAL – {proposal.plant_capacity}kW
          <br />
          (Concept to Comission)
        </h1>

        {/* Client Info */}
        <div className="client-section">
          <p className="to-label">To,</p>
          <p className="client-name">
            {proposal.client_name || '[Client Name]'}
          </p>
          <p className="client-address">{proposal.address || '[Address]'}</p>
          <p className="client-city">{proposal.city || '[City]'}</p>
        </div>

        {/* 1. About Mihira Energy Solutions */}
        <section className="proposal-section">
          <h2 className="section-title">1. ABOUT MIHIRA ENERGY SOLUTIONS</h2>
          <p className="section-content">{proposal.about}</p>

          <h3 className="subsection-title">
            Our Core Services -{' '}
            {proposal.proposal_type === 'BOOT' ? 'BOOT' : 'EPC (Turnkey)'} Model
          </h3>
          <ul className="bullet-list">
            {proposal.services &&
              proposal.services.map((service, idx) => (
                <li key={idx}>{service}</li>
              ))}
          </ul>
        </section>

        {/* 2. Project Overview */}
        <section className="proposal-section">
          <h2 className="section-title">2. PROJECT OVERVIEW</h2>
          <p className="section-content">
            Mihira Energy Solutions is pleased to submit this proposal for the
            design, supply, installation, and commissioning of a{' '}
            {proposal.plant_capacity} kW On-Grid Rooftop Solar Power Plant at
            the premises of {proposal.client_name || '[Client Name]'}.
          </p>
        </section>

        {/* Page Break */}
        <div className="page-break"></div>

        {/* 3. Technical Specifications */}
        <section className="proposal-section">
          <h2 className="section-title">
            3. TECHNICAL SPECIFICATIONS & SCOPE OF SUPPLY
          </h2>

          {/* Solar Modules */}
          <h3 className="subsection-title">Solar Modules</h3>
          <ul className="spec-list">
            <li>
              <strong>Capacity:</strong> {proposal.plant_capacity} kW
            </li>
            <li>
              <strong>Type:</strong> {panelWatt} Wp Bifacial, Half-Cut, 144
              Cells
            </li>
            <li>
              <strong>Make:</strong>{' '}
              {proposal.panel_makes && proposal.panel_makes.length > 0
                ? proposal.panel_makes
                    .filter((m) => m !== 'Custom')
                    .join(' / ') +
                  (proposal.panel_makes.includes('Custom') &&
                  proposal.custom_panel_make
                    ? ' / ' + proposal.custom_panel_make
                    : '')
                : 'N/A'}
            </li>
            <li>
              <strong>Quantity:</strong> {proposal.total_panels} Modules
            </li>
            <li>
              <strong>Warranty:</strong>
              <ul className="nested-list">
                <li>
                  <strong>Product Warranty:</strong> {proposal.product_warranty}
                </li>
                <li>
                  <strong>Performance Warranty:</strong>{' '}
                  {proposal.performance_warranty}
                </li>
              </ul>
            </li>
          </ul>

          {/* Generation Projections */}
          <h3 className="subsection-title">Generation Projections</h3>
          <ul className="spec-list">
            <li>
              <strong>Per Day:</strong> ~{proposal.per_day_units} units per kW
              installed (MNRE benchmark)
            </li>
            <li>
              <strong>Monthly Units:</strong> ~{proposal.monthly_units} units
            </li>
            <li>
              <strong>Monthly savings:</strong> ~₹
              {Math.round(proposal.monthly_savings)}
            </li>
            <li>
              <strong>Annual savings:</strong> ~₹
              {Math.round(proposal.annual_savings / 100000)} lakhs
            </li>
            {proposal.proposal_type === 'Turnkey' && (
              <>
                <li>
                  <strong>Estimated payback period:</strong> ~6 years
                </li>
                <li>
                  <strong>Government Subsidy:</strong> ₹78000 /KW
                </li>
              </>
            )}
            <li>
              <strong>Lifetime savings:</strong> ~₹
              {Math.round(proposal.lifetime_savings / 10000000)} Crores
            </li>
          </ul>

          {/* Grid-Tie Inverters */}
          <h3 className="subsection-title">Grid-Tie Inverters (GTI)</h3>
          <ul className="spec-list">
            <li>
              <strong>Configuration:</strong>
              <ul className="nested-list">
                {proposal.inverters &&
                  proposal.inverters.map((inv, idx) => (
                    <li key={idx}>
                      {inv.capacity} x {inv.count} Nos.
                    </li>
                  ))}
              </ul>
            </li>
            <li>
              <strong>Efficiency:</strong> Up to 98%
            </li>
            <li>
              <strong>Make:</strong>{' '}
              {proposal.inverter_makes && proposal.inverter_makes.length > 0
                ? proposal.inverter_makes
                    .filter((m) => m !== 'Custom')
                    .join(' / ') +
                  (proposal.inverter_makes.includes('Custom') &&
                  proposal.custom_inverter_make
                    ? ' / ' + proposal.custom_inverter_make
                    : '')
                : 'N/A'}
            </li>
            <li>
              <strong>Warranty:</strong> {proposal.product_warranty}
            </li>
          </ul>

          {/* Mounting Structure */}
          <h3 className="subsection-title">Mounting Structure</h3>
          <ul className="spec-list">
            <li>{proposal.mounting_structure?.type}</li>
            <li>{proposal.mounting_structure?.design}</li>
            <li>
              <strong>Warranty:</strong> {proposal.mounting_structure?.warranty}
            </li>
          </ul>

          {/* Electrical Balance of System */}
          <h3 className="subsection-title">
            Electrical Balance of System (BoS)
          </h3>
          <ul className="spec-list">
            {proposal.electrical_bos &&
              proposal.electrical_bos.map((item, idx) => (
                <li key={idx}>
                  <strong>{item.label}:</strong> {item.value}
                </li>
              ))}
          </ul>
        </section>

        {/* Page Break */}
        <div className="page-break"></div>

        {/* Installation & Commissioning */}
        <section className="proposal-section">
          <h3 className="subsection-title">Installation & Commissioning</h3>
          <ul className="spec-list">
            {proposal.installation?.points &&
              proposal.installation.points.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
            <li>{proposal.installation?.includedExcluded} in project cost</li>
          </ul>

          {/* Monitoring & Approvals */}
          <h3 className="subsection-title">Monitoring & Approvals</h3>
          <ul className="spec-list">
            {proposal.monitoring?.points &&
              proposal.monitoring.points.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
          </ul>

          {/* Logistics */}
          <h3 className="subsection-title">Logistics</h3>
          <ul className="spec-list">
            {proposal.logistics?.points &&
              proposal.logistics.points.map((point, idx) => (
                <li key={idx}>
                  {point} -{' '}
                  <strong>{proposal.logistics.includedExcluded}</strong>
                </li>
              ))}
          </ul>
        </section>

        {/* 4. Performance & Degradation */}
        <section className="proposal-section">
          <h2 className="section-title">4. PERFORMANCE & DEGRADATION</h2>
          <ul className="spec-list">
            <li>
              <strong>Annual Degradation:</strong>{' '}
              {proposal.performance?.degradation}
            </li>
            <li>Designed for long-term stable energy generation</li>
          </ul>
        </section>

        {/* 5. Project Timeline */}
        <section className="proposal-section">
          <h2 className="section-title">5. PROJECT TIMELINE</h2>
          <ul className="spec-list">
            {proposal.timeline?.points &&
              proposal.timeline.points.map((point, idx) => (
                <li key={idx}>{point}</li>
              ))}
          </ul>
        </section>

        {/* 6. Insurance (if applicable) */}
        {proposal.proposal_type === 'Turnkey' && (
          <section className="proposal-section">
            <h2 className="section-title">6. INSURANCE</h2>
            <p
              className="section-content"
              style={{ fontWeight: 'bold', color: '#0066cc' }}
            >
              We are providing a complimentary of 5-Year Insurance to your
              rooftop solar and description of Coverage is mentioned below,
            </p>
            <ul className="spec-list">
              <li>
                Fire & Allied Perils (Covers loss of or damage to insured solar
                power plant due to fire & allied perils installed at rooftop)
              </li>
              <li>
                Burglary (Covers loss of or damage to insured property installed
                at roof top due to burglary)
              </li>
              <li>
                Public Liability (Covers legal liability against third party
                property or bodily injury resulting form accident at the insured
                solar power plant)
              </li>
            </ul>
          </section>
        )}

        {/* Page Break */}
        <div className="page-break"></div>

        {/* 7. Payment Terms */}
        <section className="proposal-section">
          <h2 className="section-title">7. PAYMENT TERMS</h2>
          <ul className="spec-list">
            {proposal.payment_terms?.milestones &&
              proposal.payment_terms.milestones.map((milestone, idx) => (
                <li key={idx}>
                  <strong>{milestone.description}:</strong>{' '}
                  {milestone.percentage}
                </li>
              ))}
          </ul>

          <p className="section-content" style={{ marginTop: '16px' }}>
            {proposal.payment_terms?.paymentMethods}
          </p>
          <div className="bank-details">
            <p>
              <strong>Account number:</strong>{' '}
              {proposal.payment_terms?.accountNumber}
            </p>
            <p>
              <strong>Name:</strong> {proposal.payment_terms?.accountName}
            </p>
            <p>
              <strong>IFSC CODE:</strong> {proposal.payment_terms?.ifscCode}
            </p>
            <p>
              <strong>Branch:</strong> {proposal.payment_terms?.branch}
            </p>
          </div>
        </section>

        {/* 8. Commercials */}
        <section className="proposal-section">
          <h2 className="section-title">8. COMMERCIALS</h2>
          <h3 className="subsection-title">
            Total Project Cost (
            {proposal.proposal_type === 'BOOT' ? 'BOOT' : 'Turnkey EPC'})
          </h3>

          <div className="price-box">
            <h3 className="price-amount">
              ₹ {Number(proposal.project_cost).toLocaleString('en-IN')} /-
              (Rupees {numberToWords(proposal.project_cost)} Only)
            </h3>
          </div>

          <ul className="spec-list">
            <li>{proposal.gst_type} of GST(8.9%)</li>
            <li>
              Inclusive of{' '}
              {[
                proposal.include_installation && 'installation',
                proposal.include_approvals && 'approvals',
                proposal.include_logistics && 'logistics',
                proposal.include_commissioning && 'commissioning',
              ]
                .filter(Boolean)
                .join(', ')}
            </li>
          </ul>
        </section>

        {/* Closing Statement */}
        <section className="proposal-section closing-section">
          <p className="section-content">
            {proposal.closing_statement?.paragraph1}
          </p>
          <p className="section-content">
            {proposal.closing_statement?.paragraph2}
          </p>
          <p className="section-content">
            {proposal.closing_statement?.paragraph3}
          </p>

          <div className="signature-section">
            <p>
              <strong>From</strong>
            </p>
            <p style={{ color: '#0066cc', fontWeight: 'bold' }}>
              For Mihiraa Energy Solutions Pvt. Limited
            </p>
            <p>{proposerName}</p>
            <p>Phone: {proposerPhone}</p>
          </div>

          <p className="note-section">
            <strong>Note:</strong> {proposal.closing_note}
          </p>
        </section>
      </div>
    </div>
  );
}

// Helper function to convert number to words (simplified)
function numberToWords(num) {
  const ones = [
    '',
    'One',
    'Two',
    'Three',
    'Four',
    'Five',
    'Six',
    'Seven',
    'Eight',
    'Nine',
  ];
  const tens = [
    '',
    '',
    'Twenty',
    'Thirty',
    'Forty',
    'Fifty',
    'Sixty',
    'Seventy',
    'Eighty',
    'Ninety',
  ];
  const teens = [
    'Ten',
    'Eleven',
    'Twelve',
    'Thirteen',
    'Fourteen',
    'Fifteen',
    'Sixteen',
    'Seventeen',
    'Eighteen',
    'Nineteen',
  ];

  if (num === 0) return 'Zero';

  let words = '';

  // Crores
  if (num >= 10000000) {
    words += numberToWords(Math.floor(num / 10000000)) + ' Crore ';
    num %= 10000000;
  }

  // Lakhs
  if (num >= 100000) {
    words += numberToWords(Math.floor(num / 100000)) + ' Lakh ';
    num %= 100000;
  }

  // Thousands
  if (num >= 1000) {
    words += numberToWords(Math.floor(num / 1000)) + ' Thousand ';
    num %= 1000;
  }

  // Hundreds
  if (num >= 100) {
    words += ones[Math.floor(num / 100)] + ' Hundred ';
    num %= 100;
  }

  // Tens and Ones
  if (num >= 20) {
    words += tens[Math.floor(num / 10)] + ' ';
    num %= 10;
  } else if (num >= 10) {
    words += teens[num - 10] + ' ';
    return words.trim();
  }

  if (num > 0) {
    words += ones[num] + ' ';
  }

  return words.trim();
}
