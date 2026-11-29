import { jsPDF } from 'jspdf'
import { formatDateRange } from './cvFormatting.js'

function createFileName(name) {
  const slug = (name || '')
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '')

  return `${slug || 'resume'}-resume.pdf`
}

export function downloadCvPdf(cvData) {
  const doc = new jsPDF({ orientation: 'portrait', unit: 'pt', format: 'letter' })
  const pageWidth = doc.internal.pageSize.getWidth()
  const pageHeight = doc.internal.pageSize.getHeight()
  const margin = 48
  const contentWidth = pageWidth - margin * 2
  const rightEdge = pageWidth - margin
  const metaWidth = 142
  const columnGap = 12
  const leftWidth = contentWidth - metaWidth - columnGap
  const leftEdge = margin
  let y = margin

  function ensureSpace(height) {
    if (y + height > pageHeight - margin) {
      doc.addPage()
      y = margin
    }
  }

  function drawLines(lines, x, lineHeight) {
    for (const line of lines) {
      ensureSpace(lineHeight)
      doc.text(line, x, y)
      y += lineHeight
    }
  }

  function drawSectionHeading(label) {
    ensureSpace(28)
    doc.setFont('times', 'bold')
    doc.setFontSize(10)
    doc.text(label.toUpperCase(), margin, y)
    y += 4
    doc.setDrawColor(25, 25, 25)
    doc.setLineWidth(1.1)
    doc.line(margin, y, rightEdge, y)
    y += 12
  }

  function drawEntry({ title, subtitle, from, to, location, description, openEnded }) {
    const startY = y
    const dateRange = formatDateRange(from, to, openEnded)
    const place = (location || '').trim()

    if (title) {
      doc.setFont('times', 'bold')
      doc.setFontSize(9.5)
      drawLines(doc.splitTextToSize(title.trim(), leftWidth), leftEdge, 11)
    }

    if (dateRange) {
      doc.setFont('times', 'normal')
      doc.setFontSize(8.5)
      doc.text(dateRange, rightEdge, startY, { align: 'right' })
    }

    if (place) {
      doc.setFont('times', 'normal')
      doc.setFontSize(8.5)
      doc.text(place, rightEdge, startY + 10, { align: 'right' })
    }

    if (subtitle) {
      doc.setFont('times', 'italic')
      doc.setFontSize(9)
      drawLines(doc.splitTextToSize(subtitle.trim(), leftWidth), leftEdge, 10)
    }

    if (description) {
      doc.setFont('times', 'normal')
      doc.setFontSize(9)
      const lines = description.trim().split(/\r?\n/)
      for (const line of lines) {
        if (line.trim()) {
          drawLines(doc.splitTextToSize(line.trim(), leftWidth), leftEdge, 11)
        }
      }
    }

    y += 4
  }

  const personal = cvData.personal || {}
  const name = (personal.name || '').trim() || 'Your Name'
  doc.setProperties({ title: `${name} - Resume`, author: name })

  doc.setFont('times', 'bold')
  doc.setFontSize(19)
  doc.text(name, pageWidth / 2, y + 4, {
    align: 'center',
    maxWidth: contentWidth,
  })
  y += 19

  if (personal.title && personal.title.trim()) {
    doc.setFont('times', 'italic')
    doc.setFontSize(10)
    doc.text(personal.title.trim(), pageWidth / 2, y, {
      align: 'center',
      maxWidth: contentWidth,
    })
    y += 13
  }

  const contactParts = []
  if (personal.email && personal.email.trim()) contactParts.push(personal.email.trim())
  if (personal.phone && personal.phone.trim()) contactParts.push(personal.phone.trim())
  if (personal.location && personal.location.trim()) contactParts.push(personal.location.trim())
  if (personal.linkedin && personal.linkedin.trim()) contactParts.push(personal.linkedin.trim())
  if (personal.github && personal.github.trim()) contactParts.push(personal.github.trim())

  if (contactParts.length > 0) {
    doc.setFont('times', 'normal')
    doc.setFontSize(8.5)
    drawLines(doc.splitTextToSize(contactParts.join('  |  '), contentWidth), margin, 10)
    y += 4
  }

  const experience = (cvData.experience || []).filter(
    (entry) =>
      entry.company ||
      entry.role ||
      entry.from ||
      entry.to ||
      entry.location ||
      entry.description,
  )

  if (experience.length > 0) {
    drawSectionHeading('Professional Experience')
    for (const entry of experience) {
      drawEntry({
        title: entry.role || entry.company,
        subtitle: entry.company,
        from: entry.from,
        to: entry.to,
        location: entry.location,
        description: entry.description,
        openEnded: true,
      })
    }
  }

  const education = (cvData.education || []).filter(
    (entry) =>
      entry.school ||
      entry.degree ||
      entry.field ||
      entry.from ||
      entry.to ||
      entry.location,
  )

  if (education.length > 0) {
    drawSectionHeading('Education')
    for (const entry of education) {
      drawEntry({
        title: entry.degree || entry.field || entry.school,
        subtitle: entry.field || entry.school,
        from: entry.from,
        to: entry.to,
        location: entry.location,
      })
    }
  }

  const skills = (cvData.skills || []).map((skill) => skill.trim()).filter(Boolean)
  if (skills.length > 0) {
    drawSectionHeading('Skills')
    doc.setFont('times', 'normal')
    doc.setFontSize(9)
    const columnWidth = contentWidth / 2

    for (let i = 0; i < skills.length; i += 2) {
      const leftSkill = skills[i]
      const rightSkill = skills[i + 1]
      const leftLines = doc.splitTextToSize(leftSkill, columnWidth - 14)
      const rightLines = rightSkill
        ? doc.splitTextToSize(rightSkill, columnWidth - 14)
        : []
      const rowHeight = Math.max(leftLines.length, rightLines.length) * 11

      ensureSpace(rowHeight)
      const rowY = y

      doc.setFillColor(25, 25, 25)
      doc.circle(margin + 2, rowY - 2, 1.2, 'F')
      doc.text(leftLines, margin + 9, rowY)

      if (rightSkill) {
        const rightX = margin + columnWidth
        doc.circle(rightX + 2, rowY - 2, 1.2, 'F')
        doc.text(rightLines, rightX + 9, rowY)
      }

      y = rowY + rowHeight + 2
    }
  }

  doc.save(createFileName(personal.name))
}