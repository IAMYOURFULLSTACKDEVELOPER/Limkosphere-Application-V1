import { Document, Packer, Paragraph, TextRun } from "docx";
import * as XLSX from "xlsx";
import pptxgen from "pptxgenjs";

const downloadBlob = (blob, filename) => {
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  window.URL.revokeObjectURL(url);
};

export const generateDocx = async (content, filename = "AI_Tutor_Document.docx") => {
  try {
    const paragraphs = content.split('\n').map(line => 
      new Paragraph({ children: [new TextRun(line)] })
    );

    const doc = new Document({
      sections: [{
        properties: {},
        children: paragraphs,
      }],
    });

    const blob = await Packer.toBlob(doc);
    downloadBlob(blob, filename);
  } catch (error) {
    console.error("Failed to generate DOCX:", error);
    throw error;
  }
};

export const generateXlsx = (content, filename = "AI_Tutor_Spreadsheet.xlsx") => {
  try {
    let data = [];
    try {
      data = JSON.parse(content);
      if (!Array.isArray(data)) data = [[content]];
    } catch(e) {
      data = content.split('\n').map(line => line.split(','));
    }
    
    const worksheet = XLSX.utils.aoa_to_sheet(data);
    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, "Sheet1");
    
    XLSX.writeFile(workbook, filename);
  } catch (error) {
    console.error("Failed to generate XLSX:", error);
    throw error;
  }
};

export const generatePptx = async (content, filename = "AI_Tutor_Presentation.pptx") => {
  try {
    const pptx = new pptxgen();
    
    // Create a simple slide
    const slide = pptx.addSlide();
    
    // Add text to the slide
    slide.addText(content, { x: 0.5, y: 0.5, w: '90%', h: '90%', fontSize: 18, color: "363636" });
    
    await pptx.writeFile({ fileName: filename });
  } catch (error) {
    console.error("Failed to generate PPTX:", error);
    throw error;
  }
};
