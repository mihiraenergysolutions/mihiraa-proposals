import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import './solar.css';
import { supabase } from './supabaseClient';

export default function SolarProposalForm() {
  const navigate = useNavigate();
  const { id } = useParams(); // Get proposal ID from URL if in edit mode

  /* ---------- Options ---------- */

  const commercialInverters = [
    '5kW',
    '8kW',
    '10kW',
    '12kW',
    '15kW',
    '20kW',
    '25kW',
    '30kW',
    '50kW',
    '60kW',
    '80kW',
    '100kW',
    '125kW',
    '250kW',
  ];

  const residentialInverters = [
    '0.7kW',
    '1kW',
    '1.5kW',
    '2kW',
    '2.5kW',
    '3kW',
    '3.3kW',
    '3.6kW',
    '4kW',
    '5kW',
    '6kW',
    '7.5kW',
    '10kW',
  ];

  const warranties = [
    'As per manufacturer',
    '5 years',
    '7 years',
    '8 years',
    '10 years',
    '15 years',
    '25 years',
    '30 years',
  ];

  const panelMakeOptions = [
    'Tata',
    'Adani',
    'Waaree',
    'Gautham',
    'Vikram',
    'Custom',
  ];
  const inverterMakeOptions = ['Solis', 'Growatt', 'Polycab', 'Custom'];

  /* ---------- State ---------- */

  const [plantCapacity, setPlantCapacity] = useState('');
  const [bootTariff, setBootTariff] = useState('');
  const [bootContractPeriod, setBootContractPeriod] = useState(5);
  const [bootCostPerKw, setBootCostPerKw] = useState('');
  const [turnkeyCostPerKw, setTurnkeyCostPerKw] = useState('');

  const [form, setForm] = useState({
    proposalType: 'BOOT',
    clientName: '',
    address: '',
    city: '',
    projectType: 'residential',
    panelType: '610',
    customPanel: '',
    productWarranty: 'As per manufacturer',
    performanceWarranty: 'As per manufacturer',
  });

  /* ---------- Default Selected Makes ---------- */

  const [panelMakes, setPanelMakes] = useState(['Tata', 'Adani', 'Waaree']);
  const [customPanelMake, setCustomPanelMake] = useState('');

  const [inverterMakes, setInverterMakes] = useState(['Solis', 'Polycab']);
  const [customInverterMake, setCustomInverterMake] = useState('');

  /* ---------- About Section ---------- */

  const [aboutEditable, setAboutEditable] = useState(false);
  const [about, setAbout] = useState(
    `Mihira Energy Solutions is a professionally managed solar EPC company specializing in residential, commercial, and institutional solar power projects. We enable customers to significantly reduce their electricity (EB) bills by transitioning to clean and sustainable solar energy.

Our team has collectively delivered projects aggregating over 2 GW across India. Mihira Energy Solutions brings proven engineering expertise, reliable execution, and long-term operational support.`
  );

  /* ---------- Core Services ---------- */

  const [servicesEditable, setServicesEditable] = useState(false);
  const [services, setServices] = useState([
    'EPC',
    'BOOT',
    'Rooftop Solar EPC (End-to-End Turnkey Execution)',
    'Complete design, engineering, procurement, installation, testing & commissioning',
    'On-grid rooftop solar plants for homes, apartments, factories, and commercial buildings',
    'Use of MNRE-approved structures and Tier-1 components only',
    'Single-point responsibility from project initiation to post-commissioning support',
  ]);

  /* ---------- Mounting Structure ---------- */

  const [mountingEditable, setMountingEditable] = useState(false);
  const [mountingStructure, setMountingStructure] = useState({
    type: 'Hot-Dip Galvanized Steel Structure',
    design: 'Designed as per MNRE & IS standards',
    warranty: 'As per manufacturer',
  });

  /* ---------- Electrical BoS ---------- */

  const [bosEditable, setBosEditable] = useState(false);
  const [electricalBos, setElectricalBos] = useState([
    { label: 'DC Cables', value: 'Polycab' },
    { label: 'AC Cables', value: 'Polycab' },
    { label: 'ACDB & DCDB', value: 'Siemens / L&T' },
    {
      label: 'Earthing',
      value: 'Chemical earthing with rods (MNRE compliant)',
    },
    { label: 'Lightning Arrestors', value: 'MNRE compliant' },
    {
      label: 'Other Hardware',
      value: 'Nuts, bolts, conduits, trays - MNRE compliant',
    },
  ]);

  /* ---------- Installation & Commissioning ---------- */

  const [installationEditable, setInstallationEditable] = useState(false);
  const [installation, setInstallation] = useState({
    includedExcluded: 'Included',
    points: [
      'Complete installation, testing & commissioning',
      'Executed strictly as per MNRE standards',
    ],
  });

  /* ---------- Monitoring & Approvals ---------- */

  const [monitoringEditable, setMonitoringEditable] = useState(false);
  const [monitoring, setMonitoring] = useState({
    approvalScope: 'Mihira',
    points: [
      'First 10 days - Included',
      'Net Metering & Government Approvals: In Mihira scope',
      'Local customer support required where applicable',
    ],
  });

  /* ---------- Logistics ---------- */

  const [logisticsEditable, setLogisticsEditable] = useState(false);
  const [logistics, setLogistics] = useState({
    includedExcluded: 'Included',
    points: ['Transportation of all materials to site'],
  });

  /* ---------- Performance & Degradation ---------- */

  const [performanceEditable, setPerformanceEditable] = useState(false);
  const [performance, setPerformance] = useState({
    degradation: '~0.8% per year',
  });

  /* ---------- Project Timeline ---------- */

  const [timelineEditable, setTimelineEditable] = useState(false);
  const [timeline, setTimeline] = useState({
    points: [
      '30 to 45 days from work order and approvals',
      'Designed for long-term stable energy generation',
    ],
  });

  /* ---------- Payment Terms ---------- */

  const [paymentEditable, setPaymentEditable] = useState(false);
  const [paymentTerms, setPaymentTerms] = useState({
    accountNumber: '50200118300114',
    accountName: 'MIHIRA ENERGY SOLUTIONS',
    ifscCode: 'HDFC0001243',
    branch: 'Dabagardens branch Visakhapatnam',
    paymentMethods: 'Only Cheques/UPI/RTGS accepted',
    milestones: [
      {
        description: 'Purchase order confirmation',
        percentage: '30% of the project amount',
      },
      {
        description: 'After material dispatch',
        percentage: '60% of the project amount',
      },
      {
        description: 'After installation and testing',
        percentage: '10% of the project amount',
      },
    ],
  });

  /* ---------- Commercials ---------- */

  const [projectCost, setProjectCost] = useState('1260000');
  const [gstType, setGstType] = useState('Exclusive');
  const [includeInstallation, setIncludeInstallation] = useState(true);
  const [includeApprovals, setIncludeApprovals] = useState(true);
  const [includeLogistics, setIncludeLogistics] = useState(true);
  const [includeCommissioning, setIncludeCommissioning] = useState(true);

  /* ---------- Closing Statement ---------- */

  const [closingEditable, setClosingEditable] = useState(false);
  const [closingStatement, setClosingStatement] = useState({
    paragraph1: `We believe this proposal offers the best balance of quality, reliability, long-term performance, and value for ${
      form.clientName || '[Client Name]'
    }. By choosing Mihira Energy Solutions as your EPC partner, the community will benefit from reduced electricity expenses, stable power generation, and a sustainable energy asset designed to perform reliably for decades.`,
    paragraph2: `We assure complete transparency, strict adherence to MNRE and statutory norms, and single-point accountability throughout the project lifecycle from engineering and approvals to commissioning and after-sales support.`,
    paragraph3: `We look forward to the opportunity to partner with ${
      form.clientName || '[Client Name]'
    } in building a cleaner, greener, and cost-efficient energy future.`,
  });

  const proposerOptions = [
    { name: 'Teja Prakash', phone: '+91 9573065732' },
    { name: 'Bharath Kumar', phone: '+91 72074 28288' },
    { name: 'Surya', phone: '+91 96660 980980' },
    { name: 'Pavanesh Addala', phone: '+91 8886325249' },
    { name: 'Akshith', phone: '+91 70135 38959' },
    { name: 'Other', phone: '' },
  ];

  const [selectedProposer, setSelectedProposer] = useState('Teja Prakash');
  const [customProposerName, setCustomProposerName] = useState('');
  const [customProposerPhone, setCustomProposerPhone] = useState('');
  const [closingNote, setClosingNote] = useState(
    'This is a computer generated quote and hence no signature required'
  );

  /* ---------- Supabase State ---------- */

  const [proposalId, setProposalId] = useState(null);
  const [uniqueProposalId, setUniqueProposalId] = useState(null);
  const [isSaving, setIsSaving] = useState(false);
  const [saveMessage, setSaveMessage] = useState('');
  const [proposals, setProposals] = useState([]);
  const [showLoadDialog, setShowLoadDialog] = useState(false);

  /* ---------- Save to Database ---------- */

  const saveProposal = async () => {
    setIsSaving(true);
    setSaveMessage('');

    try {
      const proposalData = {
        client_name: form.clientName,
        address: form.address,
        city: form.city,
        proposal_type: form.proposalType,
        project_type: form.projectType,
        plant_capacity: Number(plantCapacity) || null,
        panel_type: form.panelType,
        custom_panel: form.customPanel,
        total_panels: totalPanels,
        panel_makes: panelMakes,
        custom_panel_make: customPanelMake,
        inverters: inverters,
        inverter_makes: inverterMakes,
        custom_inverter_make: customInverterMake,
        product_warranty: form.productWarranty,
        performance_warranty: form.performanceWarranty,
        boot_tariff: Number(bootTariff) || null,
        boot_contract_period: bootContractPeriod,
        boot_cost_per_kw: Number(bootCostPerKw) || null,
        turnkey_cost_per_kw: Number(turnkeyCostPerKw) || null,
        per_day_units: perDayUnits,
        per_unit_cost: Number(perUnitCost) || null,
        monthly_units: monthlyUnits,
        discount_percent: discountPercent,
        monthly_savings: monthlySavings,
        annual_savings: annualSavings,
        savings_till_contract: savingsTillContract,
        lifetime_savings: lifetimeSavings,
        project_cost: Number(projectCost) || null,
        gst_type: gstType,
        include_installation: includeInstallation,
        include_approvals: includeApprovals,
        include_logistics: includeLogistics,
        include_commissioning: includeCommissioning,
        about: about,
        services: services,
        mounting_structure: mountingStructure,
        electrical_bos: electricalBos,
        installation: installation,
        monitoring: monitoring,
        logistics: logistics,
        performance: performance,
        timeline: timeline,
        payment_terms: paymentTerms,
        closing_statement: closingStatement,
        selected_proposer: selectedProposer,
        custom_proposer_name: customProposerName,
        custom_proposer_phone: customProposerPhone,
        closing_note: closingNote,
      };

      let result;
      if (proposalId) {
        // Update existing proposal
        result = await supabase
          .from('solar_proposals')
          .update(proposalData)
          .eq('id', proposalId)
          .select();
      } else {
        // Insert new proposal
        result = await supabase
          .from('solar_proposals')
          .insert([proposalData])
          .select();
      }

      if (result.error) {
        throw result.error;
      }

      if (result.data && result.data[0]) {
        setProposalId(result.data[0].id);
        setUniqueProposalId(result.data[0].unique_proposal_id);
        setSaveMessage(
          `✓ Proposal saved successfully! Proposal ID: ${result.data[0].unique_proposal_id}`
        );

        // Redirect to proposal detail page after 1 second
        setTimeout(() => {
          navigate(`/proposal/${result.data[0].unique_proposal_id}`);
        }, 1000);
      }
    } catch (error) {
      console.error('Error saving proposal:', error);
      setSaveMessage(`✗ Error saving proposal: ${error.message}`);
    } finally {
      setIsSaving(false);
      setTimeout(() => setSaveMessage(''), 5000);
    }
  };

  /* ---------- Load from Database ---------- */

  const loadProposals = async () => {
    try {
      const { data, error } = await supabase
        .from('solar_proposals')
        .select(
          'id, unique_proposal_id, client_name, city, created_at, proposal_type'
        )
        .order('created_at', { ascending: false });

      if (error) throw error;
      setProposals(data || []);
      setShowLoadDialog(true);
    } catch (error) {
      console.error('Error loading proposals:', error);
      alert(`Error loading proposals: ${error.message}`);
    }
  };

  const loadProposal = async (uuid) => {
    try {
      const { data, error } = await supabase
        .from('solar_proposals')
        .select('*')
        .eq('id', uuid)
        .single();

      if (error) throw error;

      if (data) {
        loadProposalData(data);
        setShowLoadDialog(false);

        // Navigate to edit mode
        navigate(`/edit/${data.unique_proposal_id}`);

        setSaveMessage(
          `✓ Proposal loaded successfully! Proposal ID: ${data.unique_proposal_id}`
        );
        setTimeout(() => setSaveMessage(''), 5000);
      }
    } catch (error) {
      console.error('Error loading proposal:', error);
      alert(`Error loading proposal: ${error.message}`);
    }
  };

  const createNewProposal = () => {
    if (
      confirm(
        'Are you sure you want to create a new proposal? Unsaved changes will be lost.'
      )
    ) {
      window.location.reload();
    }
  };

  /* ---------- Load proposal if editing (URL has ID) ---------- */

  useEffect(() => {
    if (id) {
      // Load the proposal for editing
      const loadForEdit = async () => {
        try {
          const { data, error } = await supabase
            .from('solar_proposals')
            .select('*')
            .eq('unique_proposal_id', id)
            .single();

          if (error) throw error;

          if (data) {
            // Populate all fields with loaded data
            loadProposalData(data);
          }
        } catch (error) {
          console.error('Error loading proposal for edit:', error);
          alert('Error loading proposal: ' + error.message);
          navigate('/');
        }
      };

      loadForEdit();
    }
  }, [id]);

  const loadProposalData = (data) => {
    setProposalId(data.id);
    setUniqueProposalId(data.unique_proposal_id);
    setForm({
      clientName: data.client_name || '',
      address: data.address || '',
      city: data.city || '',
      proposalType: data.proposal_type || 'BOOT',
      projectType: data.project_type || 'residential',
      panelType: data.panel_type || '610',
      customPanel: data.custom_panel || '',
      productWarranty: data.product_warranty || 'As per manufacturer',
      performanceWarranty: data.performance_warranty || 'As per manufacturer',
    });
    setPlantCapacity(data.plant_capacity?.toString() || '');
    setPanelMakes(data.panel_makes || ['Tata', 'Adani', 'Waaree']);
    setCustomPanelMake(data.custom_panel_make || '');
    setInverters(data.inverters || [{ capacity: '', count: 1 }]);
    setInverterMakes(data.inverter_makes || ['Solis', 'Polycab']);
    setCustomInverterMake(data.custom_inverter_make || '');
    setBootTariff(data.boot_tariff?.toString() || '');
    setBootContractPeriod(data.boot_contract_period || 5);
    setBootCostPerKw(data.boot_cost_per_kw?.toString() || '');
    setTurnkeyCostPerKw(data.turnkey_cost_per_kw?.toString() || '');
    setPerDayUnits(data.per_day_units || 4);
    setPerUnitCost(data.per_unit_cost?.toString() || '');
    setProjectCost(data.project_cost?.toString() || '');
    setGstType(data.gst_type || 'Exclusive');
    setIncludeInstallation(data.include_installation ?? true);
    setIncludeApprovals(data.include_approvals ?? true);
    setIncludeLogistics(data.include_logistics ?? true);
    setIncludeCommissioning(data.include_commissioning ?? true);
    setAbout(data.about || '');
    setServices(data.services || []);
    setMountingStructure(
      data.mounting_structure || {
        type: 'Hot-Dip Galvanized Steel Structure',
        design: 'Designed as per MNRE & IS standards',
        warranty: 'As per manufacturer',
      }
    );
    setElectricalBos(data.electrical_bos || []);
    setInstallation(
      data.installation || {
        includedExcluded: 'Included',
        points: [],
      }
    );
    setMonitoring(
      data.monitoring || {
        approvalScope: 'Mihira',
        points: [],
      }
    );
    setLogistics(
      data.logistics || {
        includedExcluded: 'Included',
        points: [],
      }
    );
    setPerformance(
      data.performance || {
        degradation: '~0.8% per year',
      }
    );
    setTimeline(data.timeline || { points: [] });
    setPaymentTerms(
      data.payment_terms || {
        accountNumber: '50200118300114',
        accountName: 'MIHIRA ENERGY SOLUTIONS',
        ifscCode: 'HDFC0001243',
        branch: 'Dabagardens branch Visakhapatnam',
        paymentMethods: 'Only Cheques/UPI/RTGS accepted',
        milestones: [],
      }
    );
    setClosingStatement(
      data.closing_statement || {
        paragraph1: '',
        paragraph2: '',
        paragraph3: '',
      }
    );
    setSelectedProposer(data.selected_proposer || 'Teja Prakash');
    setCustomProposerName(data.custom_proposer_name || '');
    setCustomProposerPhone(data.custom_proposer_phone || '');
    setClosingNote(
      data.closing_note ||
        'This is a computer generated quote and hence no signature required'
    );
  };

  /* ---------- Generation Inputs ---------- */

  const [perDayUnits, setPerDayUnits] = useState(4);
  const [perUnitCost, setPerUnitCost] = useState('');

  /* ---------- Update closing statement with client name ---------- */

  useEffect(() => {
    setClosingStatement({
      paragraph1: `We believe this proposal offers the best balance of quality, reliability, long-term performance, and value for ${
        form.clientName || '[Client Name]'
      }. By choosing Mihira Energy Solutions as your EPC partner, the community will benefit from reduced electricity expenses, stable power generation, and a sustainable energy asset designed to perform reliably for decades.`,
      paragraph2: `We assure complete transparency, strict adherence to MNRE and statutory norms, and single-point accountability throughout the project lifecycle from engineering and approvals to commissioning and after-sales support.`,
      paragraph3: `We look forward to the opportunity to partner with ${
        form.clientName || '[Client Name]'
      } in building a cleaner, greener, and cost-efficient energy future.`,
    });
  }, [form.clientName]);

  /* ---------- Panel Calculation ---------- */

  const panelWatt =
    form.panelType === 'custom'
      ? Number(form.customPanel)
      : Number(form.panelType);

  const totalPanels =
    plantCapacity && panelWatt
      ? Math.round(Number(plantCapacity) / (panelWatt / 1000))
      : 0;

  /* ---------- Calculate Project Cost for BOOT and Turnkey ---------- */

  useEffect(() => {
    if (plantCapacity) {
      if (form.proposalType === 'BOOT' && bootCostPerKw) {
        const calculatedCost = Number(plantCapacity) * Number(bootCostPerKw);
        setProjectCost(calculatedCost.toString());
      } else if (form.proposalType === 'Turnkey' && turnkeyCostPerKw) {
        const calculatedCost = Number(plantCapacity) * Number(turnkeyCostPerKw);
        setProjectCost(calculatedCost.toString());
      }
    }
  }, [form.proposalType, plantCapacity, bootCostPerKw, turnkeyCostPerKw]);

  /* ---------- Generation & Savings ---------- */

  const monthlyUnits =
    plantCapacity && perDayUnits
      ? Math.round(Number(plantCapacity) * perDayUnits * 30)
      : 0;

  const discountPercent =
    form.proposalType === 'BOOT' && bootTariff
      ? (((perUnitCost || 0) - bootTariff) / bootTariff) * 100
      : 0;

  const monthlySavings =
    form.proposalType === 'Turnkey'
      ? monthlyUnits * (perUnitCost || 0)
      : monthlyUnits * ((perUnitCost || 0) - (bootTariff || 0));

  const annualSavings = monthlySavings * 12;

  const savingsTillContract =
    form.proposalType === 'BOOT'
      ? monthlyUnits *
        ((perUnitCost || 0) - (bootTariff || 0)) *
        12 *
        bootContractPeriod
      : 0;

  const lifetimeSavings =
    form.proposalType === 'BOOT'
      ? monthlyUnits * (perUnitCost || 0) * 12 * 25 - savingsTillContract
      : monthlyUnits * (perUnitCost || 0) * 12 * 25;

  /* ---------- Inverter Suggestion ---------- */

  const [inverters, setInverters] = useState([{ capacity: '', count: 1 }]);

  const suggestInverters = (capacity) => {
    if (!capacity) return [];

    const available =
      form.projectType === 'commercial'
        ? commercialInverters
        : residentialInverters;

    const sizes = available.map((v) => parseFloat(v)).sort((a, b) => b - a);

    let remaining = capacity;
    const result = [];

    for (let size of sizes) {
      if (remaining >= size) {
        const count = Math.floor(remaining / size);
        result.push({ capacity: size + 'kW', count });
        remaining -= size * count;
      }
    }

    return result.length ? result : [{ capacity: '', count: 1 }];
  };

  useEffect(() => {
    if (plantCapacity) {
      setInverters(suggestInverters(Number(plantCapacity)));
    }
  }, [plantCapacity, form.projectType]);

  const inverterOptions =
    form.projectType === 'commercial'
      ? commercialInverters
      : residentialInverters;

  const toggleMultiSelect = (value, list, setter) => {
    if (list.includes(value)) setter(list.filter((v) => v !== value));
    else setter([...list, value]);
  };

  /* ---------- UI ---------- */

  return (
    <div className="container">
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: '20px',
        }}
      >
        <h2>
          {id
            ? `Edit Proposal #${uniqueProposalId || id}`
            : 'Solar Proposal Generator'}
        </h2>
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={createNewProposal}
            style={{
              padding: '10px 20px',
              backgroundColor: '#6c757d',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            New Proposal
          </button>
          <button
            onClick={loadProposals}
            style={{
              padding: '10px 20px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
            }}
          >
            Load Proposal
          </button>
          <button
            onClick={saveProposal}
            disabled={isSaving}
            style={{
              padding: '10px 20px',
              backgroundColor: isSaving ? '#6c757d' : '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: isSaving ? 'not-allowed' : 'pointer',
            }}
          >
            {isSaving
              ? 'Saving...'
              : proposalId
              ? 'Update Proposal'
              : 'Save Proposal'}
          </button>
        </div>
      </div>

      {saveMessage && (
        <div
          style={{
            padding: '12px',
            marginBottom: '20px',
            backgroundColor: saveMessage.includes('✓') ? '#d4edda' : '#f8d7da',
            color: saveMessage.includes('✓') ? '#155724' : '#721c24',
            borderRadius: '4px',
            border: `1px solid ${
              saveMessage.includes('✓') ? '#c3e6cb' : '#f5c6cb'
            }`,
          }}
        >
          {saveMessage}
        </div>
      )}

      {/* Load Dialog */}
      {showLoadDialog && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            zIndex: 1000,
          }}
        >
          <div
            style={{
              backgroundColor: 'white',
              padding: '30px',
              borderRadius: '8px',
              maxWidth: '600px',
              maxHeight: '80vh',
              overflow: 'auto',
              width: '90%',
            }}
          >
            <h3>Load Proposal</h3>
            {proposals.length === 0 ? (
              <p>No saved proposals found.</p>
            ) : (
              <div>
                {proposals.map((proposal) => (
                  <div
                    key={proposal.id}
                    style={{
                      padding: '15px',
                      marginBottom: '10px',
                      border: '1px solid #ddd',
                      borderRadius: '4px',
                      cursor: 'pointer',
                      transition: 'background-color 0.2s',
                    }}
                    onClick={() => loadProposal(proposal.id)}
                    onMouseEnter={(e) =>
                      (e.currentTarget.style.backgroundColor = '#f8f9fa')
                    }
                    onMouseLeave={(e) =>
                      (e.currentTarget.style.backgroundColor = 'white')
                    }
                  >
                    <div style={{ fontWeight: 'bold', fontSize: '16px' }}>
                      #{proposal.unique_proposal_id} -{' '}
                      {proposal.client_name || 'Unnamed Client'}
                    </div>
                    <div style={{ fontSize: '14px', color: '#666' }}>
                      {proposal.city} | {proposal.proposal_type}
                    </div>
                    <div style={{ fontSize: '12px', color: '#999' }}>
                      Created: {new Date(proposal.created_at).toLocaleString()}
                    </div>
                  </div>
                ))}
              </div>
            )}
            <button
              onClick={() => setShowLoadDialog(false)}
              style={{
                marginTop: '20px',
                padding: '10px 20px',
                backgroundColor: '#6c757d',
                color: 'white',
                border: 'none',
                borderRadius: '4px',
                cursor: 'pointer',
              }}
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* Client Info */}
      <section>
        <label>Client Name</label>
        <input
          value={form.clientName}
          onChange={(e) => setForm({ ...form, clientName: e.target.value })}
        />

        <label>Client Address</label>
        <textarea
          value={form.address}
          onChange={(e) => setForm({ ...form, address: e.target.value })}
        />

        <label>Client City</label>
        <input
          value={form.city}
          onChange={(e) => setForm({ ...form, city: e.target.value })}
        />
      </section>

      {/* About */}
      <section>
        <div className="sectionHeader">
          <h3>About Mihira Energy Solutions</h3>
          <button onClick={() => setAboutEditable(!aboutEditable)}>
            {aboutEditable ? 'Save' : 'Edit'}
          </button>
        </div>
        {aboutEditable ? (
          <textarea value={about} onChange={(e) => setAbout(e.target.value)} />
        ) : (
          <p className="box">{about}</p>
        )}
      </section>

      {/* Core Services */}
      <section>
        <div className="sectionHeader">
          <h3>Core Services</h3>
          <button onClick={() => setServicesEditable(!servicesEditable)}>
            {servicesEditable ? 'Save' : 'Edit'}
          </button>
        </div>

        {servicesEditable ? (
          <>
            {services.map((s, i) => (
              <input
                key={i}
                value={s}
                onChange={(e) => {
                  const copy = [...services];
                  copy[i] = e.target.value;
                  setServices(copy);
                }}
              />
            ))}
            <button
              className="addBtn"
              onClick={() => setServices([...services, ''])}
            >
              + Add Service
            </button>
          </>
        ) : (
          <ul className="box">
            {services.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        )}
      </section>

      {/* Technical Specifications */}
      <section>
        <h3>Technical Specifications</h3>

        <label>Project Type</label>
        <select
          value={form.projectType}
          onChange={(e) => setForm({ ...form, projectType: e.target.value })}
        >
          <option value="residential">Residential</option>
          <option value="commercial">Commercial</option>
        </select>

        <label>Plant Capacity (kW)</label>
        <input
          type="number"
          value={plantCapacity}
          onChange={(e) => setPlantCapacity(e.target.value)}
        />

        <p className="info">Suggested Inverter Mapping</p>
        {inverters.map((inv, i) => (
          <div key={i} className="row">
            <select
              value={inv.capacity}
              onChange={(e) => {
                const copy = [...inverters];
                copy[i].capacity = e.target.value;
                setInverters(copy);
              }}
            >
              <option value="">Select</option>
              {inverterOptions.map((opt) => (
                <option key={opt}>{opt}</option>
              ))}
            </select>
            <input
              type="number"
              min="1"
              value={inv.count}
              onChange={(e) => {
                const copy = [...inverters];
                copy[i].count = e.target.value;
                setInverters(copy);
              }}
            />
          </div>
        ))}

        <label>Inverter Make</label>
        {inverterMakeOptions.map((m) => (
          <label key={m}>
            <input
              type="checkbox"
              checked={inverterMakes.includes(m)}
              onChange={() =>
                toggleMultiSelect(m, inverterMakes, setInverterMakes)
              }
            />{' '}
            {m}
          </label>
        ))}
        {inverterMakes.includes('Custom') && (
          <input
            placeholder="Enter custom inverter make"
            value={customInverterMake}
            onChange={(e) => setCustomInverterMake(e.target.value)}
          />
        )}

        <label>Panel Type</label>
        <select
          value={form.panelType}
          onChange={(e) => setForm({ ...form, panelType: e.target.value })}
        >
          <option value="610">610wp</option>
          <option value="630">630wp</option>
          <option value="custom">Custom</option>
        </select>

        {form.panelType === 'custom' && (
          <input
            placeholder="Enter panel watt"
            value={form.customPanel}
            onChange={(e) => setForm({ ...form, customPanel: e.target.value })}
          />
        )}

        <label>Panel Make</label>
        {panelMakeOptions.map((m) => (
          <label key={m}>
            <input
              type="checkbox"
              checked={panelMakes.includes(m)}
              onChange={() => toggleMultiSelect(m, panelMakes, setPanelMakes)}
            />{' '}
            {m}
          </label>
        ))}

        {panelMakes.includes('Custom') && (
          <input
            placeholder="Enter custom panel make"
            value={customPanelMake}
            onChange={(e) => setCustomPanelMake(e.target.value)}
          />
        )}

        <label>Total Panels</label>
        <input value={totalPanels} readOnly />

        <label>Inverter Warranty</label>
        <select
          value={form.productWarranty}
          onChange={(e) =>
            setForm({ ...form, productWarranty: e.target.value })
          }
        >
          {warranties.map((w) => (
            <option key={w}>{w}</option>
          ))}
        </select>

        <label>Performance Warranty</label>
        <select
          value={form.performanceWarranty}
          onChange={(e) =>
            setForm({ ...form, performanceWarranty: e.target.value })
          }
        >
          {warranties.map((w) => (
            <option key={w}>{w}</option>
          ))}
        </select>
      </section>

      {/* Generation & Savings */}
      <section>
        <h3>Generation & Savings Projections</h3>

        <label>Type of Proposal</label>
        <select
          value={form.proposalType}
          onChange={(e) => setForm({ ...form, proposalType: e.target.value })}
        >
          <option>BOOT</option>
          <option>Turnkey</option>
        </select>

        {form.proposalType === 'BOOT' && (
          <>
            <label>BOOT Cost per kW (₹)</label>
            <input
              type="number"
              value={bootCostPerKw}
              onChange={(e) => setBootCostPerKw(e.target.value)}
              placeholder="Enter cost per kW"
            />

            <label>BOOT Tariff (₹ / unit)</label>
            <input
              type="number"
              value={bootTariff}
              onChange={(e) => setBootTariff(Number(e.target.value))}
            />

            <label>BOOT Contract Period</label>
            <select
              value={bootContractPeriod}
              onChange={(e) => setBootContractPeriod(Number(e.target.value))}
            >
              {[5, 6, 8, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20].map(
                (y) => (
                  <option key={y} value={y}>
                    {y} Years
                  </option>
                )
              )}
            </select>
          </>
        )}

        {form.proposalType === 'Turnkey' && (
          <>
            <label>Turnkey Cost per kW (₹)</label>
            <input
              type="number"
              value={turnkeyCostPerKw}
              onChange={(e) => setTurnkeyCostPerKw(e.target.value)}
              placeholder="Enter cost per kW"
            />
          </>
        )}

        <label>Per Day Units per kW</label>
        <input
          type="number"
          value={perDayUnits}
          onChange={(e) => setPerDayUnits(Number(e.target.value))}
        />

        <label>Monthly Units</label>
        <input value={monthlyUnits} readOnly />

        <label>Per Unit Cost (₹)</label>
        <input
          type="number"
          value={perUnitCost}
          onChange={(e) => setPerUnitCost(Number(e.target.value))}
        />

        {form.proposalType === 'BOOT' && (
          <>
            <label>Discount (%)</label>
            <input value={discountPercent.toFixed(2)} readOnly />
          </>
        )}

        <label>Monthly Savings (₹)</label>
        <input value={monthlySavings.toFixed(0)} readOnly />

        <label>Annual Savings (₹)</label>
        <input value={annualSavings.toFixed(0)} readOnly />

        {form.proposalType === 'BOOT' && (
          <>
            <label>Savings Till Contract Period (₹)</label>
            <input value={savingsTillContract.toFixed(0)} readOnly />
          </>
        )}

        <label>Lifetime Savings (₹)</label>
        <input value={lifetimeSavings.toFixed(0)} readOnly />
      </section>

      {/* Mounting Structure */}
      <section>
        <div className="sectionHeader">
          <h3>Mounting Structure</h3>
          <button onClick={() => setMountingEditable(!mountingEditable)}>
            {mountingEditable ? 'Save' : 'Edit'}
          </button>
        </div>

        {mountingEditable ? (
          <>
            <label>Type</label>
            <input
              value={mountingStructure.type}
              onChange={(e) =>
                setMountingStructure({
                  ...mountingStructure,
                  type: e.target.value,
                })
              }
            />

            <label>Design</label>
            <input
              value={mountingStructure.design}
              onChange={(e) =>
                setMountingStructure({
                  ...mountingStructure,
                  design: e.target.value,
                })
              }
            />

            <label>Warranty</label>
            <select
              value={mountingStructure.warranty}
              onChange={(e) =>
                setMountingStructure({
                  ...mountingStructure,
                  warranty: e.target.value,
                })
              }
            >
              {warranties.map((w) => (
                <option key={w}>{w}</option>
              ))}
            </select>
          </>
        ) : (
          <div className="box">
            <p>
              <strong>Type:</strong> {mountingStructure.type}
            </p>
            <p>
              <strong>Design:</strong> {mountingStructure.design}
            </p>
            <p>
              <strong>Warranty:</strong> {mountingStructure.warranty}
            </p>
          </div>
        )}
      </section>

      {/* Electrical Balance of System */}
      <section>
        <div className="sectionHeader">
          <h3>Electrical Balance of System (BoS)</h3>
          <button onClick={() => setBosEditable(!bosEditable)}>
            {bosEditable ? 'Save' : 'Edit'}
          </button>
        </div>

        {bosEditable ? (
          <>
            {electricalBos.map((item, i) => (
              <div key={i} style={{ marginBottom: '12px' }}>
                <div
                  style={{
                    display: 'flex',
                    gap: '8px',
                    alignItems: 'flex-start',
                  }}
                >
                  <div style={{ flex: 1 }}>
                    <label>Label</label>
                    <input
                      value={item.label}
                      onChange={(e) => {
                        const copy = [...electricalBos];
                        copy[i].label = e.target.value;
                        setElectricalBos(copy);
                      }}
                      placeholder="e.g., DC Cables"
                    />
                    <label>Value</label>
                    <input
                      value={item.value}
                      onChange={(e) => {
                        const copy = [...electricalBos];
                        copy[i].value = e.target.value;
                        setElectricalBos(copy);
                      }}
                      placeholder="e.g., Polycab"
                    />
                  </div>
                  <button
                    className="deleteBtn"
                    onClick={() =>
                      setElectricalBos(
                        electricalBos.filter((_, idx) => idx !== i)
                      )
                    }
                    style={{ marginTop: '24px' }}
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
            <button
              className="addBtn"
              onClick={() =>
                setElectricalBos([...electricalBos, { label: '', value: '' }])
              }
            >
              + Add Item
            </button>
          </>
        ) : (
          <div className="box">
            {electricalBos.map((item, i) => (
              <p key={i}>
                <strong>{item.label}:</strong> {item.value}
              </p>
            ))}
          </div>
        )}
      </section>

      {/* Installation & Commissioning */}
      <section>
        <div className="sectionHeader">
          <h3>Installation & Commissioning</h3>
          <button
            onClick={() => setInstallationEditable(!installationEditable)}
          >
            {installationEditable ? 'Save' : 'Edit'}
          </button>
        </div>

        {installationEditable ? (
          <>
            <label>Included/Excluded in project cost</label>
            <select
              value={installation.includedExcluded}
              onChange={(e) =>
                setInstallation({
                  ...installation,
                  includedExcluded: e.target.value,
                })
              }
            >
              <option>Included</option>
              <option>Excluded</option>
            </select>

            <label style={{ marginTop: '16px' }}>Points</label>
            {installation.points.map((point, i) => (
              <div
                key={i}
                style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}
              >
                <input
                  value={point}
                  onChange={(e) => {
                    const copy = [...installation.points];
                    copy[i] = e.target.value;
                    setInstallation({ ...installation, points: copy });
                  }}
                  style={{ flex: 1 }}
                />
                <button
                  className="deleteBtn"
                  onClick={() =>
                    setInstallation({
                      ...installation,
                      points: installation.points.filter((_, idx) => idx !== i),
                    })
                  }
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              className="addBtn"
              onClick={() =>
                setInstallation({
                  ...installation,
                  points: [...installation.points, ''],
                })
              }
            >
              + Add Point
            </button>
          </>
        ) : (
          <div className="box">
            <p>
              <strong>Project Cost:</strong> {installation.includedExcluded}
            </p>
            <ul>
              {installation.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Monitoring & Approvals */}
      <section>
        <div className="sectionHeader">
          <h3>Monitoring & Approvals</h3>
          <button onClick={() => setMonitoringEditable(!monitoringEditable)}>
            {monitoringEditable ? 'Save' : 'Edit'}
          </button>
        </div>

        {monitoringEditable ? (
          <>
            <label>Net Metering & Government Approvals Scope</label>
            <select
              value={monitoring.approvalScope}
              onChange={(e) =>
                setMonitoring({
                  ...monitoring,
                  approvalScope: e.target.value,
                })
              }
            >
              <option value="Mihira">Mihira's scope</option>
              <option value="Client">Client's scope</option>
            </select>

            <label style={{ marginTop: '16px' }}>Points</label>
            {monitoring.points.map((point, i) => (
              <div
                key={i}
                style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}
              >
                <input
                  value={point}
                  onChange={(e) => {
                    const copy = [...monitoring.points];
                    copy[i] = e.target.value;
                    setMonitoring({ ...monitoring, points: copy });
                  }}
                  style={{ flex: 1 }}
                />
                <button
                  className="deleteBtn"
                  onClick={() =>
                    setMonitoring({
                      ...monitoring,
                      points: monitoring.points.filter((_, idx) => idx !== i),
                    })
                  }
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              className="addBtn"
              onClick={() =>
                setMonitoring({
                  ...monitoring,
                  points: [...monitoring.points, ''],
                })
              }
            >
              + Add Point
            </button>
          </>
        ) : (
          <div className="box">
            <p>
              <strong>Net Metering & Approvals Scope:</strong> In{' '}
              {monitoring.approvalScope}
              's scope
            </p>
            <ul>
              {monitoring.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Logistics */}
      <section>
        <div className="sectionHeader">
          <h3>Logistics</h3>
          <button onClick={() => setLogisticsEditable(!logisticsEditable)}>
            {logisticsEditable ? 'Save' : 'Edit'}
          </button>
        </div>

        {logisticsEditable ? (
          <>
            <label>Included/Excluded</label>
            <select
              value={logistics.includedExcluded}
              onChange={(e) =>
                setLogistics({
                  ...logistics,
                  includedExcluded: e.target.value,
                })
              }
            >
              <option>Included</option>
              <option>Excluded</option>
            </select>

            <label style={{ marginTop: '16px' }}>Points</label>
            {logistics.points.map((point, i) => (
              <div
                key={i}
                style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}
              >
                <input
                  value={point}
                  onChange={(e) => {
                    const copy = [...logistics.points];
                    copy[i] = e.target.value;
                    setLogistics({ ...logistics, points: copy });
                  }}
                  style={{ flex: 1 }}
                />
                <button
                  className="deleteBtn"
                  onClick={() =>
                    setLogistics({
                      ...logistics,
                      points: logistics.points.filter((_, idx) => idx !== i),
                    })
                  }
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              className="addBtn"
              onClick={() =>
                setLogistics({
                  ...logistics,
                  points: [...logistics.points, ''],
                })
              }
            >
              + Add Point
            </button>
          </>
        ) : (
          <div className="box">
            <p>
              <strong>Status:</strong> {logistics.includedExcluded}
            </p>
            <ul>
              {logistics.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Performance & Degradation */}
      <section>
        <div className="sectionHeader">
          <h3>Performance & Degradation</h3>
          <button onClick={() => setPerformanceEditable(!performanceEditable)}>
            {performanceEditable ? 'Save' : 'Edit'}
          </button>
        </div>

        {performanceEditable ? (
          <>
            <label>Annual Degradation</label>
            <input
              value={performance.degradation}
              onChange={(e) =>
                setPerformance({ ...performance, degradation: e.target.value })
              }
            />
          </>
        ) : (
          <div className="box">
            <p>
              <strong>Annual Degradation:</strong> {performance.degradation}
            </p>
          </div>
        )}
      </section>

      {/* Project Timeline */}
      <section>
        <div className="sectionHeader">
          <h3>Project Timeline</h3>
          <button onClick={() => setTimelineEditable(!timelineEditable)}>
            {timelineEditable ? 'Save' : 'Edit'}
          </button>
        </div>

        {timelineEditable ? (
          <>
            <label>Timeline Points</label>
            {timeline.points.map((point, i) => (
              <div
                key={i}
                style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}
              >
                <input
                  value={point}
                  onChange={(e) => {
                    const copy = [...timeline.points];
                    copy[i] = e.target.value;
                    setTimeline({ ...timeline, points: copy });
                  }}
                  style={{ flex: 1 }}
                />
                <button
                  className="deleteBtn"
                  onClick={() =>
                    setTimeline({
                      ...timeline,
                      points: timeline.points.filter((_, idx) => idx !== i),
                    })
                  }
                >
                  Remove
                </button>
              </div>
            ))}
            <button
              className="addBtn"
              onClick={() =>
                setTimeline({
                  ...timeline,
                  points: [...timeline.points, ''],
                })
              }
            >
              + Add Point
            </button>
          </>
        ) : (
          <div className="box">
            <ul>
              {timeline.points.map((point, i) => (
                <li key={i}>{point}</li>
              ))}
            </ul>
          </div>
        )}
      </section>

      {/* Payment Terms */}
      <section>
        <div className="sectionHeader">
          <h3>Payment Terms</h3>
          <button onClick={() => setPaymentEditable(!paymentEditable)}>
            {paymentEditable ? 'Save' : 'Edit'}
          </button>
        </div>

        {paymentEditable ? (
          <>
            <label>Payment Methods</label>
            <input
              value={paymentTerms.paymentMethods}
              onChange={(e) =>
                setPaymentTerms({
                  ...paymentTerms,
                  paymentMethods: e.target.value,
                })
              }
            />

            <label style={{ marginTop: '16px' }}>Payment Milestones</label>
            {paymentTerms.milestones.map((milestone, i) => (
              <div
                key={i}
                style={{
                  marginBottom: '16px',
                  padding: '12px',
                  border: '1px solid #e0e0e0',
                  borderRadius: '4px',
                }}
              >
                <div
                  style={{ display: 'flex', gap: '8px', marginBottom: '8px' }}
                >
                  <div style={{ flex: 1 }}>
                    <label>Description</label>
                    <input
                      value={milestone.description}
                      onChange={(e) => {
                        const copy = [...paymentTerms.milestones];
                        copy[i].description = e.target.value;
                        setPaymentTerms({ ...paymentTerms, milestones: copy });
                      }}
                    />
                  </div>
                  <button
                    className="deleteBtn"
                    onClick={() =>
                      setPaymentTerms({
                        ...paymentTerms,
                        milestones: paymentTerms.milestones.filter(
                          (_, idx) => idx !== i
                        ),
                      })
                    }
                    style={{ marginTop: '24px' }}
                  >
                    Remove
                  </button>
                </div>
                <label>Amount/Percentage</label>
                <input
                  value={milestone.percentage}
                  onChange={(e) => {
                    const copy = [...paymentTerms.milestones];
                    copy[i].percentage = e.target.value;
                    setPaymentTerms({ ...paymentTerms, milestones: copy });
                  }}
                />
              </div>
            ))}
            <button
              className="addBtn"
              onClick={() =>
                setPaymentTerms({
                  ...paymentTerms,
                  milestones: [
                    ...paymentTerms.milestones,
                    { description: '', percentage: '' },
                  ],
                })
              }
            >
              + Add Milestone
            </button>

            <label style={{ marginTop: '24px' }}>Bank Account Details</label>

            <label>Account Number</label>
            <input
              value={paymentTerms.accountNumber}
              onChange={(e) =>
                setPaymentTerms({
                  ...paymentTerms,
                  accountNumber: e.target.value,
                })
              }
            />

            <label>Account Name</label>
            <input
              value={paymentTerms.accountName}
              onChange={(e) =>
                setPaymentTerms({
                  ...paymentTerms,
                  accountName: e.target.value,
                })
              }
            />

            <label>IFSC Code</label>
            <input
              value={paymentTerms.ifscCode}
              onChange={(e) =>
                setPaymentTerms({
                  ...paymentTerms,
                  ifscCode: e.target.value,
                })
              }
            />

            <label>Branch</label>
            <input
              value={paymentTerms.branch}
              onChange={(e) =>
                setPaymentTerms({ ...paymentTerms, branch: e.target.value })
              }
            />
          </>
        ) : (
          <div className="box">
            <p>{paymentTerms.paymentMethods}</p>
            <p style={{ marginTop: '16px', fontWeight: 'bold' }}>
              Payment Milestones:
            </p>
            {paymentTerms.milestones.map((milestone, i) => (
              <p key={i}>
                <strong>{milestone.description}:</strong> {milestone.percentage}
              </p>
            ))}
            <p style={{ marginTop: '16px', fontWeight: 'bold' }}>
              Bank Account Details:
            </p>
            <p>
              <strong>Account Number:</strong> {paymentTerms.accountNumber}
            </p>
            <p>
              <strong>Name:</strong> {paymentTerms.accountName}
            </p>
            <p>
              <strong>IFSC Code:</strong> {paymentTerms.ifscCode}
            </p>
            <p>
              <strong>Branch:</strong> {paymentTerms.branch}
            </p>
          </div>
        )}
      </section>

      {/* Commercials */}
      <section>
        <h3>Commercials for Total Project Cost (Turnkey EPC)</h3>

        <label>Total Project Cost (₹)</label>
        <input
          type="number"
          value={projectCost}
          onChange={(e) => setProjectCost(e.target.value)}
          readOnly={
            (form.proposalType === 'BOOT' && bootCostPerKw) ||
            (form.proposalType === 'Turnkey' && turnkeyCostPerKw)
          }
          style={{
            backgroundColor:
              (form.proposalType === 'BOOT' && bootCostPerKw) ||
              (form.proposalType === 'Turnkey' && turnkeyCostPerKw)
                ? '#f5f5f5'
                : 'white',
          }}
        />
        {((form.proposalType === 'BOOT' && bootCostPerKw) ||
          (form.proposalType === 'Turnkey' && turnkeyCostPerKw)) && (
          <p className="info" style={{ fontSize: '12px', color: '#666' }}>
            Auto-calculated from Plant Capacity × Cost per kW
          </p>
        )}

        <label>GST (8.9%)</label>
        <select value={gstType} onChange={(e) => setGstType(e.target.value)}>
          <option>Inclusive</option>
          <option>Exclusive</option>
        </select>

        <div style={{ marginTop: '16px' }}>
          <label>
            <input
              type="checkbox"
              checked={includeInstallation}
              onChange={(e) => setIncludeInstallation(e.target.checked)}
            />{' '}
            Installation
          </label>

          <label>
            <input
              type="checkbox"
              checked={includeApprovals}
              onChange={(e) => setIncludeApprovals(e.target.checked)}
            />{' '}
            Approvals
          </label>

          <label>
            <input
              type="checkbox"
              checked={includeLogistics}
              onChange={(e) => setIncludeLogistics(e.target.checked)}
            />{' '}
            Logistics
          </label>

          <label>
            <input
              type="checkbox"
              checked={includeCommissioning}
              onChange={(e) => setIncludeCommissioning(e.target.checked)}
            />{' '}
            Commissioning
          </label>
        </div>
      </section>

      {/* Closing Statement */}
      <section>
        <div className="sectionHeader">
          <h3>Closing Statement</h3>
          <button onClick={() => setClosingEditable(!closingEditable)}>
            {closingEditable ? 'Save' : 'Edit'}
          </button>
        </div>

        {closingEditable ? (
          <>
            <label>Paragraph 1</label>
            <textarea
              value={closingStatement.paragraph1}
              onChange={(e) =>
                setClosingStatement({
                  ...closingStatement,
                  paragraph1: e.target.value,
                })
              }
              rows="4"
            />

            <label>Paragraph 2</label>
            <textarea
              value={closingStatement.paragraph2}
              onChange={(e) =>
                setClosingStatement({
                  ...closingStatement,
                  paragraph2: e.target.value,
                })
              }
              rows="4"
            />

            <label>Paragraph 3</label>
            <textarea
              value={closingStatement.paragraph3}
              onChange={(e) =>
                setClosingStatement({
                  ...closingStatement,
                  paragraph3: e.target.value,
                })
              }
              rows="3"
            />

            <label style={{ marginTop: '16px' }}>Proposer Name</label>
            <select
              value={selectedProposer}
              onChange={(e) => setSelectedProposer(e.target.value)}
            >
              {proposerOptions.map((p) => (
                <option key={p.name} value={p.name}>
                  {p.name}
                </option>
              ))}
            </select>

            {selectedProposer === 'Other' && (
              <>
                <label>Custom Proposer Name</label>
                <input
                  value={customProposerName}
                  onChange={(e) => setCustomProposerName(e.target.value)}
                  placeholder="Enter proposer name"
                />

                <label>Custom Proposer Phone</label>
                <input
                  value={customProposerPhone}
                  onChange={(e) => setCustomProposerPhone(e.target.value)}
                  placeholder="Enter phone number"
                />
              </>
            )}

            <label>Note</label>
            <textarea
              value={closingNote}
              onChange={(e) => setClosingNote(e.target.value)}
              rows="2"
            />
          </>
        ) : (
          <div className="box">
            <p>{closingStatement.paragraph1}</p>
            <p style={{ marginTop: '12px' }}>{closingStatement.paragraph2}</p>
            <p style={{ marginTop: '12px' }}>{closingStatement.paragraph3}</p>

            <p style={{ marginTop: '24px', fontWeight: 'bold' }}>From</p>
            <p>For Mihiraa Energy Solutions Pvt. Limited</p>

            <p style={{ marginTop: '12px' }}>
              <strong>Proposer name:</strong>{' '}
              {selectedProposer === 'Other'
                ? customProposerName || '[Enter Name]'
                : selectedProposer}
            </p>
            <p>
              <strong>Phone:</strong>{' '}
              {selectedProposer === 'Other'
                ? customProposerPhone || '[Enter Phone]'
                : proposerOptions.find((p) => p.name === selectedProposer)
                    ?.phone}
            </p>

            <p style={{ marginTop: '16px', fontStyle: 'italic' }}>
              Note: {closingNote}
            </p>
          </div>
        )}
      </section>

      {/* Save Button at Bottom */}
      <section>
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            padding: '20px',
            backgroundColor: '#f8f9fa',
            borderRadius: '8px',
            border: '2px solid #dee2e6',
          }}
        >
          <div>
            {uniqueProposalId && (
              <div
                style={{
                  display: 'inline-block',
                  padding: '10px 20px',
                  backgroundColor: '#28a745',
                  color: 'white',
                  borderRadius: '6px',
                  fontWeight: 'bold',
                  fontSize: '18px',
                }}
              >
                Proposal ID: #{uniqueProposalId}
              </div>
            )}
          </div>
          <button
            onClick={saveProposal}
            disabled={isSaving}
            style={{
              padding: '15px 40px',
              fontSize: '18px',
              fontWeight: 'bold',
              backgroundColor: isSaving ? '#6c757d' : '#28a745',
              color: 'white',
              border: 'none',
              borderRadius: '6px',
              cursor: isSaving ? 'not-allowed' : 'pointer',
              boxShadow: '0 2px 4px rgba(0,0,0,0.2)',
              transition: 'all 0.3s ease',
            }}
            onMouseEnter={(e) => {
              if (!isSaving) {
                e.target.style.backgroundColor = '#218838';
                e.target.style.transform = 'translateY(-2px)';
                e.target.style.boxShadow = '0 4px 8px rgba(0,0,0,0.3)';
              }
            }}
            onMouseLeave={(e) => {
              if (!isSaving) {
                e.target.style.backgroundColor = '#28a745';
                e.target.style.transform = 'translateY(0)';
                e.target.style.boxShadow = '0 2px 4px rgba(0,0,0,0.2)';
              }
            }}
          >
            {isSaving
              ? 'Saving...'
              : proposalId
              ? 'Update Proposal'
              : 'Save Proposal'}
          </button>
        </div>
      </section>
    </div>
  );
}
