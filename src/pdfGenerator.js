import jsPDF from 'jspdf';
import 'jspdf-autotable';

/**
 * Professional PDF Generator for Solar Proposals
 * Uses jsPDF with autotable for high-quality output
 */

export class ProposalPDFGenerator {
  constructor(proposal) {
    this.proposal = proposal;
    this.pdf = new jsPDF('p', 'mm', 'a4');
    this.pageWidth = 210;
    this.pageHeight = 297;
    this.margin = 15;
    this.contentWidth = this.pageWidth - this.margin * 2;
    this.currentY = this.margin;
    this.pageNumber = 1;

    // Colors
    this.primaryColor = [30, 58, 138]; // #1e3a8a
    this.accentColor = [245, 158, 11]; // #f59e0b
    this.textColor = [44, 62, 80]; // #2c3e50
    this.lightGray = [248, 250, 252]; // #f8fafc

    // Fonts
    this.pdf.setFont('helvetica');
  }

  // Add custom fonts (optional - for better quality)
  loadCustomFonts() {
    // You can add custom fonts here if needed
    // For now, we'll use built-in Helvetica which looks professional
  }

  // Check if we need a new page
  checkPageBreak(requiredHeight) {
    if (this.currentY + requiredHeight > this.pageHeight - this.margin) {
      this.addPage();
      return true;
    }
    return false;
  }

  // Add a new page
  addPage() {
    this.pdf.addPage();
    this.pageNumber++;
    this.currentY = this.margin;
    this.addPageNumber();
  }

  // Add page number
  addPageNumber() {
    this.pdf.setFontSize(9);
    this.pdf.setTextColor(150, 150, 150);
    this.pdf.text(
      `${this.pageNumber}`,
      this.pageWidth / 2,
      this.pageHeight - 10,
      { align: 'center' }
    );
    this.pdf.setTextColor(...this.textColor);
  }

  // Add header with logo and company info
  addHeader() {
    // Logo placeholder (replace with actual logo)
    this.pdf.setFillColor(...this.primaryColor);
    this.pdf.rect(this.margin, this.currentY, 50, 15, 'F');

    this.pdf.setTextColor(255, 255, 255);
    this.pdf.setFontSize(16);
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.text('MIHIRAA', this.margin + 3, this.currentY + 7);

    this.pdf.setFontSize(7);
    this.pdf.setFont('helvetica', 'normal');
    this.pdf.text(
      'ENERGY SOLUTIONS PVT.LTD',
      this.margin + 3,
      this.currentY + 12
    );

    // Company info on right
    this.pdf.setTextColor(...this.primaryColor);
    this.pdf.setFontSize(9);
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.text(
      `Proposal Code: VTZ${this.proposal.unique_proposal_id}`,
      this.pageWidth - this.margin,
      this.currentY + 4,
      { align: 'right' }
    );

    this.pdf.setTextColor(100, 100, 100);
    this.pdf.setFontSize(8);
    this.pdf.setFont('helvetica', 'normal');
    this.pdf.text(
      'info@mihiraenergysolutions.com',
      this.pageWidth - this.margin,
      this.currentY + 9,
      { align: 'right' }
    );
    this.pdf.text(
      'www.mihiraenergysolutions.com',
      this.pageWidth - this.margin,
      this.currentY + 13,
      { align: 'right' }
    );

    this.currentY += 17;

    // Orange divider line
    this.pdf.setDrawColor(...this.accentColor);
    this.pdf.setLineWidth(1.5);
    this.pdf.line(
      this.margin,
      this.currentY,
      this.pageWidth - this.margin,
      this.currentY
    );

    this.currentY += 5;

    // Date
    this.pdf.setTextColor(...this.primaryColor);
    this.pdf.setFontSize(9);
    this.pdf.setFont('helvetica', 'bold');
    const date = new Date().toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'long',
      year: 'numeric',
    });
    this.pdf.text(
      `Date: ${date}`,
      this.pageWidth - this.margin,
      this.currentY,
      { align: 'right' }
    );

    this.currentY += 8;
  }

  // Add title
  addTitle() {
    this.pdf.setTextColor(...this.primaryColor);
    this.pdf.setFontSize(16);
    this.pdf.setFont('helvetica', 'bold');

    const title1 = `SOLAR PLANT INSTALLATION PROPOSAL – ${this.proposal.plant_capacity}kW`;
    const title2 = '(Concept to Commission)';

    this.pdf.text(title1, this.pageWidth / 2, this.currentY, {
      align: 'center',
    });
    this.currentY += 6;
    this.pdf.text(title2, this.pageWidth / 2, this.currentY, {
      align: 'center',
    });

    this.currentY += 10;
  }

  // Add client info
  addClientInfo() {
    this.pdf.setFontSize(9);
    this.pdf.setTextColor(...this.textColor);
    this.pdf.setFont('helvetica', 'normal');

    this.pdf.text('To,', this.margin, this.currentY);
    this.currentY += 5;

    this.pdf.setFont('helvetica', 'bold');
    this.pdf.setFontSize(11);
    this.pdf.text(
      this.proposal.client_name || '[Client Name]',
      this.margin,
      this.currentY
    );
    this.currentY += 5;

    this.pdf.setFont('helvetica', 'normal');
    this.pdf.setFontSize(9);
    if (this.proposal.address) {
      const addressLines = this.pdf.splitTextToSize(
        this.proposal.address,
        this.contentWidth
      );
      this.pdf.text(addressLines, this.margin, this.currentY);
      this.currentY += addressLines.length * 4;
    }

    if (this.proposal.city) {
      this.pdf.text(this.proposal.city, this.margin, this.currentY);
      this.currentY += 5;
    }

    this.currentY += 5;
  }

  // Add section header
  addSectionHeader(title) {
    this.checkPageBreak(15);

    // Gradient effect with rectangle
    this.pdf.setFillColor(...this.primaryColor);
    this.pdf.rect(this.margin, this.currentY, this.contentWidth, 10, 'F');

    // Orange left border
    this.pdf.setFillColor(...this.accentColor);
    this.pdf.rect(this.margin, this.currentY, 3, 10, 'F');

    // Section title text
    this.pdf.setTextColor(255, 255, 255);
    this.pdf.setFontSize(11);
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.text(title, this.margin + 8, this.currentY + 6.5);

    this.currentY += 12;
    this.pdf.setTextColor(...this.textColor);
  }

  // Add subsection header
  addSubsectionHeader(title) {
    this.checkPageBreak(10);

    // Orange left border
    this.pdf.setDrawColor(...this.accentColor);
    this.pdf.setLineWidth(2);
    this.pdf.line(this.margin, this.currentY, this.margin, this.currentY + 5);

    this.pdf.setTextColor(...this.primaryColor);
    this.pdf.setFontSize(10);
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.text(title, this.margin + 5, this.currentY + 4);

    this.currentY += 8;
    this.pdf.setTextColor(...this.textColor);
  }

  // Add paragraph
  addParagraph(text, fontSize = 9) {
    this.checkPageBreak(15);

    this.pdf.setFontSize(fontSize);
    this.pdf.setFont('helvetica', 'normal');
    const lines = this.pdf.splitTextToSize(text, this.contentWidth);

    lines.forEach((line) => {
      this.checkPageBreak(5);
      this.pdf.text(line, this.margin, this.currentY);
      this.currentY += 4.5;
    });

    this.currentY += 2;
  }

  // Add bullet list
  addBulletList(items) {
    items.forEach((item) => {
      this.checkPageBreak(6);

      // Orange bullet
      this.pdf.setFillColor(...this.accentColor);
      this.pdf.circle(this.margin + 2, this.currentY - 1.5, 0.8, 'F');

      this.pdf.setFontSize(9);
      this.pdf.setFont('helvetica', 'normal');
      const lines = this.pdf.splitTextToSize(item, this.contentWidth - 8);
      this.pdf.text(lines, this.margin + 6, this.currentY);
      this.currentY += lines.length * 4.5;
    });

    this.currentY += 2;
  }

  // Add key-value pairs (for specs)
  addKeyValueList(items) {
    items.forEach(({ key, value }) => {
      this.checkPageBreak(6);

      this.pdf.setFontSize(9);
      this.pdf.setFont('helvetica', 'bold');
      this.pdf.text(`${key}:`, this.margin + 6, this.currentY);

      this.pdf.setFont('helvetica', 'normal');
      const valueLines = this.pdf.splitTextToSize(
        value,
        this.contentWidth - 50
      );
      this.pdf.text(valueLines, this.margin + 50, this.currentY);
      this.currentY += Math.max(valueLines.length * 4.5, 5);
    });

    this.currentY += 2;
  }

  // Add table
  addTable(headers, rows) {
    this.checkPageBreak(20);

    this.pdf.autoTable({
      startY: this.currentY,
      head: [headers],
      body: rows,
      margin: { left: this.margin, right: this.margin },
      theme: 'grid',
      headStyles: {
        fillColor: this.primaryColor,
        textColor: 255,
        fontSize: 9,
        fontStyle: 'bold',
        halign: 'left',
      },
      bodyStyles: {
        fontSize: 9,
        textColor: this.textColor,
      },
      alternateRowStyles: {
        fillColor: [248, 250, 252],
      },
      styles: {
        cellPadding: 3,
        lineColor: [200, 200, 200],
        lineWidth: 0.1,
      },
    });

    this.currentY = this.pdf.lastAutoTable.finalY + 5;
  }

  // Add price box
  addPriceBox(amount, description) {
    this.checkPageBreak(25);

    // Box background
    this.pdf.setFillColor(240, 249, 255);
    this.pdf.setDrawColor(...this.primaryColor);
    this.pdf.setLineWidth(1);
    this.pdf.roundedRect(
      this.margin + 10,
      this.currentY,
      this.contentWidth - 20,
      20,
      3,
      3,
      'FD'
    );

    // Amount
    this.pdf.setTextColor(...this.primaryColor);
    this.pdf.setFontSize(14);
    this.pdf.setFont('helvetica', 'bold');
    this.pdf.text(amount, this.pageWidth / 2, this.currentY + 8, {
      align: 'center',
    });

    // Description
    this.pdf.setFontSize(9);
    this.pdf.setFont('helvetica', 'normal');
    this.pdf.text(description, this.pageWidth / 2, this.currentY + 15, {
      align: 'center',
    });

    this.currentY += 25;
    this.pdf.setTextColor(...this.textColor);
  }

  // Add bank details box
  addBankDetailsBox(details) {
    this.checkPageBreak(30);

    // Box background
    this.pdf.setFillColor(...this.lightGray);
    this.pdf.setDrawColor(...this.primaryColor);
    this.pdf.setLineWidth(0.5);
    this.pdf.rect(
      this.margin + 5,
      this.currentY,
      this.contentWidth - 10,
      25,
      'FD'
    );

    // Left border accent
    this.pdf.setFillColor(...this.primaryColor);
    this.pdf.rect(this.margin + 5, this.currentY, 2, 25, 'F');

    this.pdf.setFontSize(9);
    let yOffset = this.currentY + 5;

    details.forEach(({ key, value }) => {
      this.pdf.setFont('helvetica', 'bold');
      this.pdf.setTextColor(...this.primaryColor);
      this.pdf.text(`${key}:`, this.margin + 10, yOffset);

      this.pdf.setFont('helvetica', 'normal');
      this.pdf.setTextColor(...this.textColor);
      this.pdf.text(value, this.margin + 50, yOffset);
      yOffset += 5;
    });

    this.currentY += 30;
  }

  // Generate complete PDF
  async generate() {
    try {
      // Page 1: Header, Title, Client, About
      this.addHeader();
      this.addTitle();
      this.addClientInfo();

      // 1. About Section
      this.addSectionHeader('1. ABOUT MIHIRA ENERGY SOLUTIONS');
      this.addParagraph(this.proposal.about || '');

      this.addSubsectionHeader(
        `Our Core Services - ${this.proposal.proposal_type || 'BOOT'} Model`
      );
      if (this.proposal.services && this.proposal.services.length > 0) {
        this.addBulletList(this.proposal.services);
      }

      // 2. Project Overview
      this.addSectionHeader('2. PROJECT OVERVIEW');
      this.addParagraph(
        `Mihira Energy Solutions is pleased to submit this proposal for the design, supply, installation, and commissioning of a ${
          this.proposal.plant_capacity
        } kW On-Grid Rooftop Solar Power Plant at the premises of ${
          this.proposal.client_name || '[Client Name]'
        }.`
      );

      // 3. Technical Specifications
      this.addSectionHeader('3. TECHNICAL SPECIFICATIONS & SCOPE OF SUPPLY');

      // Solar Modules
      this.addSubsectionHeader('Solar Modules');
      const panelWatt =
        this.proposal.panel_type === 'custom'
          ? this.proposal.custom_panel
          : this.proposal.panel_type;
      const panelMakes =
        this.proposal.panel_makes && this.proposal.panel_makes.length > 0
          ? this.proposal.panel_makes
              .filter((m) => m !== 'Custom')
              .join(' / ') +
            (this.proposal.panel_makes.includes('Custom') &&
            this.proposal.custom_panel_make
              ? ' / ' + this.proposal.custom_panel_make
              : '')
          : 'N/A';

      this.addKeyValueList([
        { key: 'Capacity', value: `${this.proposal.plant_capacity} kW` },
        { key: 'Type', value: `${panelWatt} Wp Bifacial, Half-Cut, 144 Cells` },
        { key: 'Make', value: panelMakes },
        { key: 'Quantity', value: `${this.proposal.total_panels} Modules` },
      ]);

      this.addSubsectionHeader('Warranty');
      this.addKeyValueList([
        {
          key: 'Product Warranty',
          value: this.proposal.product_warranty || 'As per manufacturer',
        },
        {
          key: 'Performance Warranty',
          value: this.proposal.performance_warranty || 'As per manufacturer',
        },
      ]);

      // Generation Projections
      this.addSubsectionHeader('Generation Projections');
      this.addKeyValueList([
        {
          key: 'Per Day',
          value: `~${this.proposal.per_day_units} units per kW installed (MNRE benchmark)`,
        },
        {
          key: 'Monthly Units',
          value: `~${this.proposal.monthly_units} units`,
        },
        {
          key: 'Monthly savings',
          value: `~₹${Math.round(this.proposal.monthly_savings).toLocaleString(
            'en-IN'
          )}`,
        },
        {
          key: 'Annual savings',
          value: `~₹${Math.round(this.proposal.annual_savings / 100000)} lakhs`,
        },
        {
          key: 'Lifetime savings',
          value: `~₹${Math.round(
            this.proposal.lifetime_savings / 10000000
          )} Crores`,
        },
      ]);

      // Grid-Tie Inverters
      this.addSubsectionHeader('Grid-Tie Inverters (GTI)');
      const inverterMakes =
        this.proposal.inverter_makes && this.proposal.inverter_makes.length > 0
          ? this.proposal.inverter_makes
              .filter((m) => m !== 'Custom')
              .join(' / ') +
            (this.proposal.inverter_makes.includes('Custom') &&
            this.proposal.custom_inverter_make
              ? ' / ' + this.proposal.custom_inverter_make
              : '')
          : 'N/A';

      this.addKeyValueList([
        { key: 'Efficiency', value: 'Up to 98%' },
        { key: 'Make', value: inverterMakes },
        {
          key: 'Warranty',
          value: this.proposal.product_warranty || 'As per manufacturer',
        },
      ]);

      if (this.proposal.inverters && this.proposal.inverters.length > 0) {
        this.pdf.setFontSize(9);
        this.pdf.setFont('helvetica', 'bold');
        this.pdf.text('Configuration:', this.margin + 6, this.currentY);
        this.currentY += 5;
        this.proposal.inverters.forEach((inv) => {
          if (inv.capacity) {
            this.pdf.setFont('helvetica', 'normal');
            this.pdf.text(
              `• ${inv.capacity} x ${inv.count} Nos.`,
              this.margin + 12,
              this.currentY
            );
            this.currentY += 4.5;
          }
        });
        this.currentY += 2;
      }

      // Mounting Structure
      this.addSubsectionHeader('Mounting Structure');
      if (this.proposal.mounting_structure) {
        this.addKeyValueList([
          { key: 'Type', value: this.proposal.mounting_structure.type || '' },
          {
            key: 'Design',
            value: this.proposal.mounting_structure.design || '',
          },
          {
            key: 'Warranty',
            value: this.proposal.mounting_structure.warranty || '',
          },
        ]);
      }

      // Electrical BoS
      this.addSubsectionHeader('Electrical Balance of System (BoS)');
      if (
        this.proposal.electrical_bos &&
        this.proposal.electrical_bos.length > 0
      ) {
        this.addKeyValueList(
          this.proposal.electrical_bos.map((item) => ({
            key: item.label,
            value: item.value,
          }))
        );
      }

      // Installation & Commissioning
      this.addSubsectionHeader('Installation & Commissioning');
      if (this.proposal.installation) {
        if (
          this.proposal.installation.points &&
          this.proposal.installation.points.length > 0
        ) {
          this.addBulletList(this.proposal.installation.points);
        }
        this.addParagraph(
          `Status: ${this.proposal.installation.includedExcluded} in project cost`,
          8
        );
      }

      // Monitoring & Approvals
      this.addSubsectionHeader('Monitoring & Approvals');
      if (
        this.proposal.monitoring &&
        this.proposal.monitoring.points &&
        this.proposal.monitoring.points.length > 0
      ) {
        this.addBulletList(this.proposal.monitoring.points);
      }

      // Logistics
      this.addSubsectionHeader('Logistics');
      if (
        this.proposal.logistics &&
        this.proposal.logistics.points &&
        this.proposal.logistics.points.length > 0
      ) {
        this.addBulletList(
          this.proposal.logistics.points.map(
            (p) => `${p} - ${this.proposal.logistics.includedExcluded}`
          )
        );
      }

      // 4. Performance & Degradation
      this.addSectionHeader('4. PERFORMANCE & DEGRADATION');
      if (this.proposal.performance) {
        this.addKeyValueList([
          {
            key: 'Annual Degradation',
            value: this.proposal.performance.degradation || '~0.8% per year',
          },
        ]);
        this.addParagraph('Designed for long-term stable energy generation');
      }

      // 5. Project Timeline
      this.addSectionHeader('5. PROJECT TIMELINE');
      if (
        this.proposal.timeline &&
        this.proposal.timeline.points &&
        this.proposal.timeline.points.length > 0
      ) {
        this.addBulletList(this.proposal.timeline.points);
      }

      // 6. Insurance (if Turnkey)
      if (this.proposal.proposal_type === 'Turnkey') {
        this.addSectionHeader('6. INSURANCE');
        this.addParagraph(
          'We are providing a complimentary of 5-Year Insurance to your rooftop solar and description of Coverage is mentioned below,'
        );
        this.addBulletList([
          'Fire & Allied Perils (Covers loss of or damage to insured solar power plant due to fire & allied perils installed at rooftop)',
          'Burglary (Covers loss of or damage to insured property installed at roof top due to burglary)',
          'Public Liability (Covers legal liability against third party property or bodily injury resulting form accident at the insured solar power plant)',
        ]);
      }

      // 7. Payment Terms
      this.addSectionHeader('7. PAYMENT TERMS');
      if (this.proposal.payment_terms) {
        if (
          this.proposal.payment_terms.milestones &&
          this.proposal.payment_terms.milestones.length > 0
        ) {
          this.addBulletList(
            this.proposal.payment_terms.milestones.map(
              (m) => `${m.description}: ${m.percentage}`
            )
          );
        }

        this.addParagraph(this.proposal.payment_terms.paymentMethods || '');

        this.addBankDetailsBox([
          {
            key: 'Account number',
            value: this.proposal.payment_terms.accountNumber || '',
          },
          { key: 'Name', value: this.proposal.payment_terms.accountName || '' },
          {
            key: 'IFSC CODE',
            value: this.proposal.payment_terms.ifscCode || '',
          },
          { key: 'Branch', value: this.proposal.payment_terms.branch || '' },
        ]);
      }

      // 8. Commercials
      this.addSectionHeader('8. COMMERCIALS');
      this.addSubsectionHeader(
        `Total Project Cost (${this.proposal.proposal_type || 'BOOT'})`
      );

      const amount = `₹ ${Number(this.proposal.project_cost).toLocaleString(
        'en-IN'
      )} /-`;
      const amountWords = `(Rupees ${this.numberToWords(
        this.proposal.project_cost
      )} Only)`;
      this.addPriceBox(amount, amountWords);

      const includedItems = [
        this.proposal.include_installation && 'installation',
        this.proposal.include_approvals && 'approvals',
        this.proposal.include_logistics && 'logistics',
        this.proposal.include_commissioning && 'commissioning',
      ]
        .filter(Boolean)
        .join(', ');

      this.addBulletList([
        `${this.proposal.gst_type} of GST(8.9%)`,
        `Inclusive of ${includedItems}`,
      ]);

      // Closing Statement
      if (this.proposal.closing_statement) {
        this.currentY += 5;
        this.addParagraph(this.proposal.closing_statement.paragraph1);
        this.addParagraph(this.proposal.closing_statement.paragraph2);
        this.addParagraph(this.proposal.closing_statement.paragraph3);
      }

      // Signature
      this.currentY += 8;
      this.pdf.setFontSize(9);
      this.pdf.setFont('helvetica', 'bold');
      this.pdf.text('From', this.margin, this.currentY);
      this.currentY += 4;

      this.pdf.setTextColor(...this.primaryColor);
      this.pdf.text(
        'For Mihiraa Energy Solutions Pvt. Limited',
        this.margin,
        this.currentY
      );
      this.currentY += 5;

      this.pdf.setTextColor(...this.textColor);
      this.pdf.setFont('helvetica', 'normal');

      const proposerData = {
        'Teja Prakash': '+91 9573065732',
        'Bharath Kumar': '+91 72074 28288',
        Surya: '+91 96660 980980',
        'Pavanesh Addala': '+91 8886325249',
        Akshith: '+91 70135 38959',
      };

      const proposerName =
        this.proposal.selected_proposer === 'Other'
          ? this.proposal.custom_proposer_name
          : this.proposal.selected_proposer;
      const proposerPhone =
        this.proposal.selected_proposer === 'Other'
          ? this.proposal.custom_proposer_phone
          : proposerData[this.proposal.selected_proposer];

      this.pdf.text(proposerName || '', this.margin, this.currentY);
      this.currentY += 4;
      this.pdf.text(
        `Phone: ${proposerPhone || ''}`,
        this.margin,
        this.currentY
      );

      this.currentY += 8;
      this.pdf.setFillColor(254, 243, 199);
      this.pdf.rect(this.margin, this.currentY - 3, this.contentWidth, 8, 'F');
      this.pdf.setFontSize(8);
      this.pdf.setFont('helvetica', 'italic');
      this.pdf.text(
        `Note: ${
          this.proposal.closing_note ||
          'This is a computer generated quote and hence no signature required'
        }`,
        this.margin + 2,
        this.currentY + 2
      );

      // Add page numbers to all pages
      const totalPages = this.pdf.internal.pages.length - 1;
      for (let i = 1; i <= totalPages; i++) {
        this.pdf.setPage(i);
        this.pdf.setFontSize(9);
        this.pdf.setTextColor(150, 150, 150);
        this.pdf.text(
          `Page ${i} of ${totalPages}`,
          this.pageWidth / 2,
          this.pageHeight - 10,
          { align: 'center' }
        );
      }

      return this.pdf;
    } catch (error) {
      console.error('Error generating PDF:', error);
      throw error;
    }
  }

  // Helper: Number to words
  numberToWords(num) {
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

    if (num >= 10000000) {
      const crores = Math.floor(num / 10000000);
      words += this.numberToWords(crores) + ' Crore ';
      num %= 10000000;
    }

    if (num >= 100000) {
      const lakhs = Math.floor(num / 100000);
      words += this.numberToWords(lakhs) + ' Lakh ';
      num %= 100000;
    }

    if (num >= 1000) {
      const thousands = Math.floor(num / 1000);
      words += this.numberToWords(thousands) + ' Thousand ';
      num %= 1000;
    }

    if (num >= 100) {
      words += ones[Math.floor(num / 100)] + ' Hundred ';
      num %= 100;
    }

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

  // Save PDF
  save(filename) {
    this.pdf.save(filename);
  }
}
