'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { getProgress, isCertified, getBestExamScore } from '@/lib/lms/progressTracking';
import { jsPDF } from 'jspdf';
import { Trophy, Download, ArrowLeft, Award } from 'lucide-react';

export default function CertificatePage() {
  const [mounted, setMounted] = useState(false);
  const [progress, setProgress] = useState<any>(null);
  const [recipientName, setRecipientName] = useState('');
  const [showNameInput, setShowNameInput] = useState(false);

  useEffect(() => {
    setMounted(true);
    const currentProgress = getProgress();
    setProgress(currentProgress);

    // Load saved name from localStorage
    const savedName = localStorage.getItem('zx3_certificate_name');
    if (savedName) {
      setRecipientName(savedName);
    } else {
      setShowNameInput(true);
    }
  }, []);

  if (!mounted) {
    return null;
  }

  const certified = isCertified();
  const bestScore = getBestExamScore();

  const handleSaveName = () => {
    if (recipientName.trim()) {
      localStorage.setItem('zx3_certificate_name', recipientName.trim());
      setShowNameInput(false);
    }
  };

  const generatePDF = () => {
    const doc = new jsPDF({
      orientation: 'landscape',
      unit: 'mm',
      format: 'a4'
    });

    const pageWidth = doc.internal.pageSize.getWidth();
    const pageHeight = doc.internal.pageSize.getHeight();

    // Border
    doc.setDrawColor(25, 118, 210); // Blue
    doc.setLineWidth(2);
    doc.rect(10, 10, pageWidth - 20, pageHeight - 20);

    // Inner border
    doc.setDrawColor(147, 51, 234); // Purple
    doc.setLineWidth(0.5);
    doc.rect(15, 15, pageWidth - 30, pageHeight - 30);

    // Certificate Title
    doc.setFontSize(40);
    doc.setTextColor(37, 99, 235); // Blue
    doc.text('Certificate of Completion', pageWidth / 2, 40, { align: 'center' });

    // Subtitle
    doc.setFontSize(16);
    doc.setTextColor(100, 100, 100);
    doc.text('Zx3 Certified Reviewer Program', pageWidth / 2, 52, { align: 'center' });

    // Decorative line
    doc.setDrawColor(147, 51, 234);
    doc.setLineWidth(0.5);
    doc.line(80, 58, pageWidth - 80, 58);

    // "This certifies that"
    doc.setFontSize(14);
    doc.setTextColor(60, 60, 60);
    doc.text('This certifies that', pageWidth / 2, 75, { align: 'center' });

    // Recipient Name
    doc.setFontSize(32);
    doc.setTextColor(0, 0, 0);
    doc.setFont('helvetica', 'bold');
    doc.text(recipientName || 'Certificate Holder', pageWidth / 2, 92, { align: 'center' });

    // Underline for name
    doc.setDrawColor(100, 100, 100);
    doc.setLineWidth(0.3);
    const nameWidth = doc.getTextWidth(recipientName || 'Certificate Holder');
    doc.line(
      (pageWidth - nameWidth) / 2 - 10,
      95,
      (pageWidth + nameWidth) / 2 + 10,
      95
    );

    // Achievement text
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(14);
    doc.setTextColor(60, 60, 60);
    doc.text('has successfully completed the', pageWidth / 2, 108, { align: 'center' });

    // Program name
    doc.setFontSize(18);
    doc.setTextColor(37, 99, 235);
    doc.setFont('helvetica', 'bold');
    doc.text('Zx3 Multi-Criteria Decision Analysis Framework', pageWidth / 2, 120, {
      align: 'center'
    });

    // Description
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(12);
    doc.setTextColor(60, 60, 60);
    const description = [
      'Demonstrating comprehensive understanding of:',
      'Multi-Agent Verification • Constraint Satisfaction Logic • Tensor Structure Analysis',
      'Veto Gates & Safety Constraints • Historical Case Analysis'
    ];

    let yPos = 132;
    description.forEach(line => {
      doc.text(line, pageWidth / 2, yPos, { align: 'center' });
      yPos += 6;
    });

    // Score
    if (bestScore) {
      doc.setFontSize(14);
      doc.setTextColor(34, 197, 94); // Green
      doc.setFont('helvetica', 'bold');
      doc.text(`Certification Score: ${bestScore}%`, pageWidth / 2, yPos + 8, { align: 'center' });
    }

    // Date
    doc.setFontSize(12);
    doc.setTextColor(60, 60, 60);
    doc.setFont('helvetica', 'normal');
    const certDate = progress?.certificationDate
      ? new Date(progress.certificationDate).toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        })
      : new Date().toLocaleDateString('en-US', {
          year: 'numeric',
          month: 'long',
          day: 'numeric'
        });
    doc.text(`Certification Date: ${certDate}`, pageWidth / 2, pageHeight - 35, {
      align: 'center'
    });

    // Certificate ID
    const certId = `ZX3-${Date.now().toString(36).toUpperCase()}`;
    doc.setFontSize(10);
    doc.setTextColor(120, 120, 120);
    doc.text(`Certificate ID: ${certId}`, pageWidth / 2, pageHeight - 25, { align: 'center' });

    // Footer
    doc.setFontSize(9);
    doc.text('Zx3 Decision Assessment Framework', pageWidth / 2, pageHeight - 18, {
      align: 'center'
    });
    doc.text('Multi-Agent AI System for Ethical Decision Analysis', pageWidth / 2, pageHeight - 13, {
      align: 'center'
    });

    // Save PDF
    doc.save(`Zx3-Certificate-${recipientName.replace(/\s+/g, '-')}.pdf`);
  };

  if (!certified) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-yellow-50">
        <header className="bg-white shadow-md border-b border-gray-200">
          <div className="max-w-4xl mx-auto px-4 py-6">
            <Link
              href="/lms"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Dashboard
            </Link>
            <h1 className="text-2xl font-bold text-gray-900">Certificate</h1>
          </div>
        </header>

        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-white rounded-lg shadow-lg p-8 text-center">
            <Award className="w-16 h-16 text-gray-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-gray-900 mb-2">Not Yet Certified</h2>
            <p className="text-gray-600 mb-6">
              Complete the training modules and pass the certification exam to earn your certificate.
            </p>
            <Link
              href="/lms"
              className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
            >
              Continue Training
            </Link>
          </div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-yellow-50">
      <header className="bg-white shadow-md border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 py-6">
          <Link
            href="/lms"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Dashboard
          </Link>
          <div className="flex items-center gap-3">
            <Trophy className="w-10 h-10 text-yellow-600" />
            <div>
              <h1 className="text-3xl font-bold text-gray-900">Your Certificate</h1>
              <p className="text-sm text-gray-600 mt-1">
                Congratulations on becoming a Zx3 Certified Reviewer!
              </p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8">
        {/* Name Input */}
        {showNameInput && (
          <div className="bg-white rounded-lg shadow-lg p-6 mb-8">
            <h2 className="text-xl font-bold text-gray-900 mb-3">Enter Your Name</h2>
            <p className="text-gray-600 mb-4">
              Enter your name as you'd like it to appear on your certificate.
            </p>
            <div className="flex gap-3">
              <input
                type="text"
                value={recipientName}
                onChange={e => setRecipientName(e.target.value)}
                placeholder="Your full name"
                className="flex-1 px-4 py-2 border-2 border-gray-300 rounded-lg focus:border-blue-500 focus:outline-none"
                onKeyPress={e => e.key === 'Enter' && handleSaveName()}
              />
              <button
                onClick={handleSaveName}
                disabled={!recipientName.trim()}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-medium transition-colors"
              >
                Save
              </button>
            </div>
          </div>
        )}

        {/* Certificate Preview */}
        <div className="bg-white rounded-lg shadow-xl p-8 mb-8">
          <div className="border-8 border-blue-600 p-8">
            <div className="border-4 border-purple-300 p-12">
              <div className="text-center">
                <h2 className="text-5xl font-bold text-blue-600 mb-4">
                  Certificate of Completion
                </h2>
                <p className="text-xl text-gray-600 mb-8">Zx3 Certified Reviewer Program</p>

                <div className="border-t-2 border-b-2 border-purple-200 py-8 my-8">
                  <p className="text-lg text-gray-700 mb-4">This certifies that</p>
                  <p className="text-4xl font-bold text-gray-900 mb-4">{recipientName || 'Your Name'}</p>
                  <p className="text-lg text-gray-700">has successfully completed the</p>
                </div>

                <p className="text-2xl font-bold text-blue-600 mb-6">
                  Zx3 Multi-Criteria Decision Analysis Framework
                </p>

                <div className="text-gray-600 mb-6 space-y-2">
                  <p>Demonstrating comprehensive understanding of:</p>
                  <p className="text-sm">
                    Multi-Agent Verification • Constraint Satisfaction Logic • Tensor Structure
                    Analysis
                  </p>
                  <p className="text-sm">Veto Gates & Safety Constraints • Historical Case Analysis</p>
                </div>

                {bestScore && (
                  <p className="text-xl font-bold text-green-600 mb-6">
                    Certification Score: {bestScore}%
                  </p>
                )}

                <p className="text-gray-600">
                  Certification Date:{' '}
                  {progress?.certificationDate
                    ? new Date(progress.certificationDate).toLocaleDateString('en-US', {
                        year: 'numeric',
                        month: 'long',
                        day: 'numeric'
                      })
                    : 'Today'}
                </p>

                <div className="mt-8 pt-6 border-t border-gray-200">
                  <p className="text-sm text-gray-500">Zx3 Decision Assessment Framework</p>
                  <p className="text-xs text-gray-400">
                    Multi-Agent AI System for Ethical Decision Analysis
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <button
            onClick={generatePDF}
            disabled={!recipientName.trim()}
            className="flex items-center justify-center gap-2 px-6 py-4 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-300 disabled:cursor-not-allowed font-medium transition-colors"
          >
            <Download className="w-5 h-5" />
            Download Certificate (PDF)
          </button>

          <button
            onClick={() => setShowNameInput(true)}
            className="flex items-center justify-center gap-2 px-6 py-4 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
          >
            <Award className="w-5 h-5" />
            Change Name
          </button>
        </div>

        {/* Share */}
        <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-lg border border-blue-200 p-6 mt-8">
          <h3 className="text-lg font-bold text-gray-900 mb-3">Share Your Achievement</h3>
          <p className="text-gray-700 mb-4">
            You've earned the Zx3 Certified Reviewer credential. Share your achievement on
            professional networks and use your knowledge to improve decision-making in your
            organization.
          </p>
          <div className="flex gap-4">
            <Link
              href="/lms"
              className="px-4 py-2 bg-white border-2 border-blue-300 text-blue-600 rounded-lg hover:bg-blue-50 font-medium transition-colors"
            >
              Back to Dashboard
            </Link>
            <Link
              href="/"
              className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition-colors"
            >
              Use Assessment Tool
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
