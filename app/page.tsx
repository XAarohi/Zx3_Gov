'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useForm } from 'react-hook-form';
import {
  Shield,
  Users,
  TrendingUp,
  CheckCircle,
  AlertTriangle,
  ArrowRight,
  Sparkles,
  BarChart3,
  FileText,
  GraduationCap,
  Building2,
  Lightbulb,
  Eye,
  DollarSign
} from 'lucide-react';
import Link from 'next/link';

interface ContactFormData {
  name: string;
  email: string;
  organization: string;
  interest: string;
  message: string;
}

export default function LandingPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);
  const { register, handleSubmit, formState: { errors }, reset } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);
    // Simulate form submission
    await new Promise(resolve => setTimeout(resolve, 1000));
    console.log('Form data:', data);
    setSubmitSuccess(true);
    setIsSubmitting(false);
    reset();
    setTimeout(() => setSubmitSuccess(false), 5000);
  };

  const fadeInUp = {
    initial: { opacity: 0, y: 20 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.6 }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-br from-primary-600 via-primary-700 to-primary-900">
        {/* Grid Pattern Background */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                             linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
            backgroundSize: '50px 50px'
          }} />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-24 sm:py-32">
          <motion.div
            className="text-center"
            initial="initial"
            animate="animate"
            variants={fadeInUp}
          >
            <div className="flex justify-center mb-6">
              <Shield className="w-16 h-16 text-white" />
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white mb-6 leading-tight">
              Scaling AI Governance from<br />
              <span className="text-blue-200">20 Decisions to 20,000</span>
            </h1>

            <p className="text-xl sm:text-2xl text-blue-100 mb-12 max-w-4xl mx-auto leading-relaxed">
              Multi-agent verification infrastructure that makes deployment review
              systematic, scalable, and <span className="font-semibold text-white">creates a new profession</span>
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="#contact"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-primary-600 bg-white rounded-lg hover:bg-blue-50 transition-colors shadow-lg"
              >
                Request Pilot Partnership
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
              <Link
                href="/assess"
                className="inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white bg-primary-500 rounded-lg hover:bg-primary-400 transition-colors border-2 border-white/20"
              >
                <Sparkles className="mr-2 w-5 h-5" />
                View Live Demo
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Problem Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-16">
              The Catastrophic Gap
            </h2>

            <div className="grid md:grid-cols-3 gap-8 mb-16">
              <div className="bg-white rounded-lg shadow-lg p-8 text-center border-t-4 border-primary-600">
                <TrendingUp className="w-12 h-12 text-primary-600 mx-auto mb-4" />
                <div className="text-5xl font-bold text-gray-900 mb-2">20,000</div>
                <p className="text-gray-600 text-lg">
                  AI decisions deployed annually by organizations
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-8 text-center border-t-4 border-warning-500">
                <Users className="w-12 h-12 text-warning-500 mx-auto mb-4" />
                <div className="text-5xl font-bold text-gray-900 mb-2">~20</div>
                <p className="text-gray-600 text-lg">
                  Decisions reviewed per year by ethics boards
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-8 text-center border-t-4 border-red-600">
                <AlertTriangle className="w-12 h-12 text-red-600 mx-auto mb-4" />
                <div className="text-5xl font-bold text-gray-900 mb-2">99.9%</div>
                <p className="text-gray-600 text-lg">
                  Gap creates catastrophic blind spots
                </p>
              </div>
            </div>

            <div className="bg-red-50 border-l-4 border-red-600 p-6 rounded-r-lg">
              <h3 className="text-xl font-bold text-red-900 mb-3">
                The Cost of Blind Spots
              </h3>
              <p className="text-gray-700 mb-4">
                History shows what happens when deployment outpaces oversight:
              </p>
              <ul className="space-y-2 text-gray-700">
                <li className="flex items-start">
                  <span className="text-red-600 mr-2">•</span>
                  <span><strong>Cambridge Analytica:</strong> 87M users' data harvested without consent for political manipulation</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2">•</span>
                  <span><strong>Uber Greyball:</strong> Systematic deception of regulators and enforcement through geofencing</span>
                </li>
                <li className="flex items-start">
                  <span className="text-red-600 mr-2">•</span>
                  <span>Thousands more decisions that never faced scrutiny—until it was too late</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Solution Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-6">
              Systematic, Scalable Review Infrastructure
            </h2>
            <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
              We're not just building a tool—we're <span className="font-semibold text-primary-600">creating a profession</span>
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="text-center">
                <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-primary-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">6 Specialized AI Agents</h3>
                <p className="text-gray-600">
                  Each decision is systematically assessed across 27 evaluation points by independent agents
                </p>
              </div>

              <div className="text-center">
                <div className="bg-warning-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <Eye className="w-8 h-8 text-warning-500" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Conflict Detection (~20%)</h3>
                <p className="text-gray-600">
                  Automatically identifies decisions requiring human judgment and expert review
                </p>
              </div>

              <div className="text-center">
                <div className="bg-success-100 rounded-full w-16 h-16 flex items-center justify-center mx-auto mb-4">
                  <FileText className="w-8 h-8 text-success-600" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">Complete Audit Trails</h3>
                <p className="text-gray-600">
                  Every decision generates comprehensive documentation for compliance and accountability
                </p>
              </div>
            </div>

            {/* Flow Diagram */}
            <div className="bg-gradient-to-r from-primary-50 to-blue-50 rounded-lg p-8 border border-primary-200">
              <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">Review Process Flow</h3>
              <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                <div className="flex-1 text-center">
                  <div className="bg-white rounded-lg shadow p-4 mb-2">
                    <FileText className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                    <p className="font-semibold text-gray-900">Decision Submitted</p>
                  </div>
                </div>

                <ArrowRight className="w-6 h-6 text-primary-600 transform md:transform-none rotate-90 md:rotate-0" />

                <div className="flex-1 text-center">
                  <div className="bg-white rounded-lg shadow p-4 mb-2">
                    <Sparkles className="w-8 h-8 text-primary-600 mx-auto mb-2" />
                    <p className="font-semibold text-gray-900">6 Agents Assess</p>
                  </div>
                </div>

                <ArrowRight className="w-6 h-6 text-primary-600 transform md:transform-none rotate-90 md:rotate-0" />

                <div className="flex-1 text-center">
                  <div className="bg-white rounded-lg shadow p-4 mb-2">
                    <Eye className="w-8 h-8 text-warning-500 mx-auto mb-2" />
                    <p className="font-semibold text-gray-900">Conflict Detection</p>
                  </div>
                </div>

                <ArrowRight className="w-6 h-6 text-primary-600 transform md:transform-none rotate-90 md:rotate-0" />

                <div className="flex-1 text-center">
                  <div className="bg-white rounded-lg shadow p-4 mb-2">
                    <Users className="w-8 h-8 text-success-600 mx-auto mb-2" />
                    <p className="font-semibold text-gray-900">Human Review or Approval</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 bg-primary-50 border-l-4 border-primary-600 p-6 rounded-r-lg">
              <p className="text-lg text-gray-700">
                <strong className="text-primary-700">Key Innovation:</strong> We're creating a profession, not just automating one away.
                AI Deployment Reviewers conduct systematic oversight that was never possible before.
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Evidence Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-16">
              Validated Evidence
            </h2>

            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-success-600">
                <CheckCircle className="w-12 h-12 text-success-600 mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">5/5 Historical Failures</h3>
                <p className="text-gray-600 mb-4">
                  Retroactively caught all major governance failures tested, including Cambridge Analytica and Uber Greyball
                </p>
                <a href="#demos" className="text-primary-600 font-semibold hover:text-primary-700 flex items-center">
                  View validation dashboard
                  <ArrowRight className="ml-1 w-4 h-4" />
                </a>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-success-600">
                <DollarSign className="w-12 h-12 text-success-600 mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">$1-5 Per Review</h3>
                <p className="text-gray-600 mb-4">
                  Compared to $500-2,000 per traditional ethics board review
                </p>
                <p className="text-sm text-gray-500">
                  <strong>Cost reduction:</strong> 99%+ while increasing coverage 1,000x
                </p>
              </div>

              <div className="bg-white rounded-lg shadow-lg p-8 border-t-4 border-primary-600">
                <BarChart3 className="w-12 h-12 text-primary-600 mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">89% Gap Addressed</h3>
                <p className="text-gray-600 mb-4">
                  Solves criteria interaction problem that affects 89% of existing MCDA methods
                </p>
                <p className="text-sm text-gray-500">
                  Reference: Cinelli et al. 2020
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Live Demos Section - PROMINENT */}
      <section id="demos" className="py-20 bg-gradient-to-br from-primary-600 to-primary-800">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-white text-center mb-6">
              Experience It Live
            </h2>
            <p className="text-xl text-blue-100 text-center mb-16 max-w-3xl mx-auto">
              Three interactive demonstrations showing the complete system in action
            </p>

            <div className="grid md:grid-cols-3 gap-8">
              {/* Demo Card 1 */}
              <Link href="/assess" className="group">
                <div className="bg-white rounded-lg shadow-xl p-8 h-full hover:shadow-2xl transition-all transform hover:-translate-y-1">
                  <div className="bg-primary-100 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                    <Sparkles className="w-8 h-8 text-primary-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Try the Assessment Interface
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Paste a decision and see 6 specialized agents analyze it in real-time across 27 evaluation points
                  </p>
                  <div className="flex items-center text-primary-600 font-semibold group-hover:text-primary-700">
                    Launch demo
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>

              {/* Demo Card 2 */}
              <Link href="/assess" className="group">
                <div className="bg-white rounded-lg shadow-xl p-8 h-full hover:shadow-2xl transition-all transform hover:-translate-y-1">
                  <div className="bg-warning-100 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                    <AlertTriangle className="w-8 h-8 text-warning-500" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Explore Historical Validation
                  </h3>
                  <p className="text-gray-600 mb-6">
                    See how the system would have caught Cambridge Analytica, Uber Greyball, and other major failures
                  </p>
                  <div className="flex items-center text-primary-600 font-semibold group-hover:text-primary-700">
                    View validation
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>

              {/* Demo Card 3 */}
              <Link href="/assess" className="group">
                <div className="bg-white rounded-lg shadow-xl p-8 h-full hover:shadow-2xl transition-all transform hover:-translate-y-1">
                  <div className="bg-success-100 rounded-full w-16 h-16 flex items-center justify-center mb-6">
                    <GraduationCap className="w-8 h-8 text-success-600" />
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">
                    Review Training Curriculum
                  </h3>
                  <p className="text-gray-600 mb-6">
                    Preview the certification program for AI Deployment Reviewers—the emerging professional role
                  </p>
                  <div className="flex items-center text-primary-600 font-semibold group-hover:text-primary-700">
                    Explore curriculum
                    <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
                  </div>
                </div>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

      {/* The Profession Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-6">
              AI Deployment Reviewer: A Career Path
            </h2>
            <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
              Creating jobs in critical infrastructure, not eliminating them
            </p>

            <div className="grid md:grid-cols-2 gap-12 mb-12">
              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">The Opportunity</h3>
                <div className="space-y-4">
                  <div className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-success-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">1,000 organizations × 1,000 decisions = 1M reviews needed</p>
                      <p className="text-gray-600 text-sm">Conservative estimate of annual demand</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-success-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">2,000-10,000 jobs in critical infrastructure</p>
                      <p className="text-gray-600 text-sm">Professional reviewers needed globally</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-success-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900">Sustainable career with growing demand</p>
                      <p className="text-gray-600 text-sm">As AI deployment accelerates, oversight needs grow</p>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <h3 className="text-2xl font-bold text-gray-900 mb-6">Who Benefits</h3>
                <div className="space-y-4">
                  <div className="bg-primary-50 rounded-lg p-4 border-l-4 border-primary-600">
                    <p className="font-semibold text-gray-900 mb-1">Displaced Workers</p>
                    <p className="text-gray-600 text-sm">Retrain for meaningful work in governance infrastructure</p>
                  </div>
                  <div className="bg-primary-50 rounded-lg p-4 border-l-4 border-primary-600">
                    <p className="font-semibold text-gray-900 mb-1">Ethics & Philosophy Graduates</p>
                    <p className="text-gray-600 text-sm">Apply critical thinking skills to real-world impact</p>
                  </div>
                  <div className="bg-primary-50 rounded-lg p-4 border-l-4 border-primary-600">
                    <p className="font-semibold text-gray-900 mb-1">Content Moderators</p>
                    <p className="text-gray-600 text-sm">Transition to higher-paid, less traumatic review work</p>
                  </div>
                  <div className="bg-primary-50 rounded-lg p-4 border-l-4 border-primary-600">
                    <p className="font-semibold text-gray-900 mb-1">Career Changers</p>
                    <p className="text-gray-600 text-sm">Enter emerging field with certification pathway</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Career Pathway Diagram */}
            <div className="bg-gradient-to-r from-blue-50 to-primary-50 rounded-lg p-8 border border-primary-200">
              <h3 className="text-xl font-bold text-gray-900 mb-6 text-center">Professional Development Pathway</h3>
              <div className="grid md:grid-cols-4 gap-4">
                <div className="bg-white rounded-lg shadow p-4 text-center">
                  <div className="text-3xl font-bold text-primary-600 mb-2">1</div>
                  <p className="font-semibold text-gray-900 mb-1">Training</p>
                  <p className="text-sm text-gray-600">Learn Zx3 framework & review methodology</p>
                </div>
                <div className="bg-white rounded-lg shadow p-4 text-center">
                  <div className="text-3xl font-bold text-primary-600 mb-2">2</div>
                  <p className="font-semibold text-gray-900 mb-1">Certification</p>
                  <p className="text-sm text-gray-600">Pass assessment & demonstrate competency</p>
                </div>
                <div className="bg-white rounded-lg shadow p-4 text-center">
                  <div className="text-3xl font-bold text-primary-600 mb-2">3</div>
                  <p className="font-semibold text-gray-900 mb-1">Practice</p>
                  <p className="text-sm text-gray-600">Review decisions with AI agent support</p>
                </div>
                <div className="bg-white rounded-lg shadow p-4 text-center">
                  <div className="text-3xl font-bold text-primary-600 mb-2">4</div>
                  <p className="font-semibold text-gray-900 mb-1">Advancement</p>
                  <p className="text-sm text-gray-600">Senior reviewer, trainer, or specialist roles</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* For Organizations Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="grid md:grid-cols-2 gap-12">
              {/* For Organizations */}
              <div>
                <Building2 className="w-12 h-12 text-primary-600 mb-4" />
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  For Organizations
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-success-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">Comprehensive Review Without Bottlenecks</p>
                      <p className="text-gray-600">Review thousands of decisions annually, not just a handful</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-success-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">Systematic Documentation</p>
                      <p className="text-gray-600">Complete audit trails for regulatory compliance and internal governance</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-success-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">Scale Governance to Match Deployment</p>
                      <p className="text-gray-600">Finally match oversight velocity to innovation velocity</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-success-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">Risk Mitigation</p>
                      <p className="text-gray-600">Catch problems before they become headlines</p>
                    </div>
                  </div>
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-8 py-4 mt-8 text-lg font-semibold text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors"
                >
                  Become Pilot Partner
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
              </div>

              {/* For Funders */}
              <div>
                <Lightbulb className="w-12 h-12 text-warning-500 mb-4" />
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  For Funders
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-success-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">Job Creation in Critical Infrastructure</p>
                      <p className="text-gray-600">2,000-10,000 professional reviewer positions needed globally</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-success-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">Public Good with Sustainable Revenue</p>
                      <p className="text-gray-600">Essential infrastructure that pays for itself through organizational subscriptions</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-success-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">Dual Impact: AI Safety + Employment</p>
                      <p className="text-gray-600">Address technological risk while creating meaningful work</p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <CheckCircle className="w-6 h-6 text-success-600 mr-3 mt-1 flex-shrink-0" />
                    <div>
                      <p className="font-semibold text-gray-900 mb-1">Validated Approach</p>
                      <p className="text-gray-600">Proven to catch historical failures, addresses 89% gap in existing methods</p>
                    </div>
                  </div>
                </div>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-8 py-4 mt-8 text-lg font-semibold text-white bg-warning-500 rounded-lg hover:bg-warning-600 transition-colors"
                >
                  Review Funding Proposal
                  <ArrowRight className="ml-2 w-5 h-5" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Technical Foundation Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-6">
              Technical Foundation
            </h2>
            <p className="text-xl text-gray-600 text-center mb-16 max-w-3xl mx-auto">
              Rigorous methodology addressing fundamental gaps in decision science
            </p>

            <div className="grid md:grid-cols-3 gap-8 mb-12">
              <div className="bg-primary-50 rounded-lg p-6 border-l-4 border-primary-600">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Criteria Interaction Gap</h3>
                <p className="text-gray-700">
                  Addresses the 89% gap in Multi-Criteria Decision Analysis methods that fail to account for criteria interactions (Cinelli et al. 2020)
                </p>
              </div>

              <div className="bg-primary-50 rounded-lg p-6 border-l-4 border-primary-600">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Multi-Agent Verification</h3>
                <p className="text-gray-700">
                  6 independent agents prevent single-point failure. Disagreement signals complexity requiring human judgment
                </p>
              </div>

              <div className="bg-primary-50 rounded-lg p-6 border-l-4 border-primary-600">
                <h3 className="text-lg font-bold text-gray-900 mb-3">Hard Veto Gates</h3>
                <p className="text-gray-700">
                  Non-negotiable constraints block fundamentally harmful decisions before implementation
                </p>
              </div>
            </div>

            <div className="text-center">
              <p className="text-gray-600 mb-6">
                Full methodology, validation data, and implementation details available:
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-primary-600 bg-white border-2 border-primary-600 rounded-lg hover:bg-primary-50 transition-colors"
                >
                  <FileText className="mr-2 w-5 h-5" />
                  Request White Paper
                </a>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center px-6 py-3 text-base font-semibold text-primary-600 bg-white border-2 border-primary-600 rounded-lg hover:bg-primary-50 transition-colors"
                >
                  View GitHub (Coming Soon)
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-16">
              About the Creator
            </h2>

            <div className="bg-white rounded-lg shadow-lg p-8">
              <div className="flex flex-col md:flex-row gap-8">
                <div className="flex-shrink-0">
                  <div className="w-32 h-32 bg-primary-600 rounded-full flex items-center justify-center">
                    <Users className="w-16 h-16 text-white" />
                  </div>
                </div>
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">Independent Researcher</h3>
                  <div className="space-y-4 text-gray-700">
                    <p>
                      This framework emerged from necessity—living with Complex Regional Pain Syndrome (CRPS) and
                      navigating decisions where standard approaches failed to capture real tradeoffs.
                    </p>
                    <p>
                      The Zx3 tensor cube methodology has been rigorously validated through:
                    </p>
                    <ul className="list-disc list-inside ml-4 space-y-2">
                      <li>Retroactive analysis of 5+ major governance failures (100% detection rate)</li>
                      <li>Multi-agent verification preventing single-point decision failures</li>
                      <li>Addressing the criteria interaction gap affecting 89% of MCDA methods</li>
                      <li>Deployment in real-world decision scenarios with complete audit trails</li>
                    </ul>
                    <p>
                      <strong>Current Status:</strong> Seeking pilot partnerships and funding for large-scale validation
                      and professional certification program development.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-white">
        <div className="max-w-3xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-6">
              Get Involved
            </h2>
            <p className="text-xl text-gray-600 text-center mb-12">
              Partner with us to scale AI governance infrastructure
            </p>

            {submitSuccess && (
              <div className="mb-8 bg-success-50 border-2 border-success-600 rounded-lg p-6">
                <p className="text-success-800 font-semibold flex items-center">
                  <CheckCircle className="mr-2 w-5 h-5" />
                  Thank you! We'll be in touch soon.
                </p>
              </div>
            )}

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
              <div>
                <label htmlFor="name" className="block text-sm font-semibold text-gray-700 mb-2">
                  Name *
                </label>
                <input
                  type="text"
                  id="name"
                  {...register('name', { required: 'Name is required' })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                />
                {errors.name && (
                  <p className="mt-1 text-sm text-red-600">{errors.name.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-semibold text-gray-700 mb-2">
                  Email *
                </label>
                <input
                  type="email"
                  id="email"
                  {...register('email', {
                    required: 'Email is required',
                    pattern: {
                      value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                      message: 'Invalid email address'
                    }
                  })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                />
                {errors.email && (
                  <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="organization" className="block text-sm font-semibold text-gray-700 mb-2">
                  Organization
                </label>
                <input
                  type="text"
                  id="organization"
                  {...register('organization')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                />
              </div>

              <div>
                <label htmlFor="interest" className="block text-sm font-semibold text-gray-700 mb-2">
                  I'm interested in *
                </label>
                <select
                  id="interest"
                  {...register('interest', { required: 'Please select an option' })}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                >
                  <option value="">Select an option...</option>
                  <option value="pilot">Pilot Partnership (Organization)</option>
                  <option value="funding">Funding Opportunity</option>
                  <option value="training">Reviewer Training/Certification</option>
                  <option value="research">Research Collaboration</option>
                  <option value="other">Other</option>
                </select>
                {errors.interest && (
                  <p className="mt-1 text-sm text-red-600">{errors.interest.message}</p>
                )}
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-semibold text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  rows={5}
                  {...register('message')}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-600 focus:border-transparent"
                  placeholder="Tell us about your interest..."
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full px-8 py-4 text-lg font-semibold text-white bg-primary-600 rounded-lg hover:bg-primary-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isSubmitting ? 'Sending...' : 'Send Message'}
              </button>
            </form>
          </motion.div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid md:grid-cols-4 gap-8 mb-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <Shield className="w-8 h-8 text-primary-400" />
                <span className="text-xl font-bold">Zx3 Gov</span>
              </div>
              <p className="text-gray-400 text-sm">
                Scaling AI governance infrastructure through multi-agent verification and professional review
              </p>
            </div>

            <div>
              <h4 className="font-bold mb-4">Explore</h4>
              <ul className="space-y-2 text-sm">
                <li><Link href="/assess" className="text-gray-400 hover:text-white transition-colors">Assessment Demo</Link></li>
                <li><a href="#demos" className="text-gray-400 hover:text-white transition-colors">Historical Validation</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">Training Curriculum</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Get Involved</h4>
              <ul className="space-y-2 text-sm">
                <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">Pilot Partnership</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">Funding Opportunities</a></li>
                <li><a href="#contact" className="text-gray-400 hover:text-white transition-colors">Become a Reviewer</a></li>
              </ul>
            </div>

            <div>
              <h4 className="font-bold mb-4">Newsletter</h4>
              <p className="text-gray-400 text-sm mb-4">
                Get updates on pilots, training programs, and research
              </p>
              <form className="flex flex-col gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="px-4 py-2 rounded bg-gray-800 border border-gray-700 focus:border-primary-500 focus:ring-1 focus:ring-primary-500 text-sm"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-primary-600 hover:bg-primary-700 rounded font-semibold text-sm transition-colors"
                >
                  Subscribe
                </button>
              </form>
            </div>
          </div>

          <div className="border-t border-gray-800 pt-8 text-center text-sm text-gray-400">
            <p className="mb-2">
              © 2024 Zx3 Governance Infrastructure. Creating professions, not replacing them.
            </p>
            <p className="text-xs">
              Multi-agent decision assessment • Powered by Claude Sonnet 4.5 via Anthropic API
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
