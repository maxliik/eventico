"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Check, X, Eye, Search, Filter, ChevronDown, ArrowLeft, Users, Clock, CheckCircle, XCircle } from "lucide-react"
import Link from "next/link"

interface Registration {
  id: string
  full_name: string
  phone_number: string
  email: string
  current_status: string
  current_status_other: string | null
  has_host_experience: boolean
  years_of_experience: string
  main_objective: string
  main_objective_other: string | null
  status: "pending" | "accepted" | "declined"
  created_at: string
  updated_at: string
}

export default function AdminPage() {
  const [registrations, setRegistrations] = useState<Registration[]>([])
  const [loading, setLoading] = useState(true)
  const [selectedRegistration, setSelectedRegistration] = useState<Registration | null>(null)
  const [searchTerm, setSearchTerm] = useState("")
  const [filterStatus, setFilterStatus] = useState<"all" | "pending" | "accepted" | "declined">("all")
  const [showFilterMenu, setShowFilterMenu] = useState(false)

  useEffect(() => {
    fetchRegistrations()
  }, [])

  const fetchRegistrations = async () => {
    try {
      const response = await fetch("/api/registrations")
      const result = await response.json()
      if (result.success) {
        setRegistrations(result.data)
      }
    } catch (error) {
      console.error("Error fetching registrations:", error)
    } finally {
      setLoading(false)
    }
  }

  const updateStatus = async (id: string, status: "accepted" | "declined") => {
    try {
      const response = await fetch(`/api/registrations/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      })
      const result = await response.json()
      if (result.success) {
        setRegistrations((prev) => prev.map((r) => (r.id === id ? { ...r, status } : r)))
        if (selectedRegistration?.id === id) {
          setSelectedRegistration({ ...selectedRegistration, status })
        }
      }
    } catch (error) {
      console.error("Error updating status:", error)
    }
  }

  const filteredRegistrations = registrations.filter((r) => {
    const matchesSearch =
      r.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      r.email.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesFilter = filterStatus === "all" || r.status === filterStatus
    return matchesSearch && matchesFilter
  })

  const stats = {
    total: registrations.length,
    pending: registrations.filter((r) => r.status === "pending").length,
    accepted: registrations.filter((r) => r.status === "accepted").length,
    declined: registrations.filter((r) => r.status === "declined").length,
  }

  const formatStatus = (status: string) => {
    return status.replace(/_/g, " ").replace(/\b\w/g, (l) => l.toUpperCase())
  }

  const formatExperience = (exp: string) => {
    const map: Record<string, string> = {
      none: "No experience",
      less_than_1: "Less than 1 year",
      "1_to_2": "1 to 2 years",
      more_than_2: "More than 2 years",
    }
    return map[exp] || exp
  }

  const formatObjective = (obj: string) => {
    const map: Record<string, string> = {
      develop_skills: "Develop professional skills",
      gain_knowledge: "Gain practical knowledge",
      expand_network: "Expand professional network",
      other: "Other",
    }
    return map[obj] || obj
  }

  return (
    <div className="min-h-screen bg-black">
      {/* Background */}
      <div className="fixed inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-br from-[#325760]/30 via-black to-[#294a51]/20" />
        <div className="absolute inset-0 bg-gradient-to-tr from-[#213a45]/25 via-transparent to-[#325760]/15" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="border-b border-[#325760]/30 bg-black/80 backdrop-blur-md sticky top-0 z-50">
          <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Link
                href="/"
                className="p-2 rounded-lg border border-[#325760]/30 hover:border-[#325760] transition-colors"
              >
                <ArrowLeft size={20} className="text-gray-400" />
              </Link>
              <div>
                <h1 className="text-xl font-bold text-[#325760]">EVENTICO Admin</h1>
                <p className="text-sm text-gray-500">Registration Management</p>
              </div>
            </div>
          </div>
        </header>

        <main className="max-w-7xl mx-auto px-6 py-8">
          {/* Stats */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            {[
              { label: "Total", value: stats.total, icon: Users, color: "text-[#325760]" },
              { label: "Pending", value: stats.pending, icon: Clock, color: "text-yellow-500" },
              { label: "Accepted", value: stats.accepted, icon: CheckCircle, color: "text-green-500" },
              { label: "Declined", value: stats.declined, icon: XCircle, color: "text-[#9a1c3a]" },
            ].map((stat) => (
              <div key={stat.label} className="bg-black/60 backdrop-blur-sm border border-[#325760]/30 rounded-xl p-4">
                <div className="flex items-center gap-3">
                  <stat.icon className={`${stat.color}`} size={24} />
                  <div>
                    <p className="text-2xl font-bold text-white">{stat.value}</p>
                    <p className="text-sm text-gray-500">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Search and Filter */}
          <div className="flex flex-col md:flex-row gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500" size={20} />
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full bg-black/60 border border-[#325760]/30 rounded-lg pl-12 pr-4 py-3 text-white placeholder:text-gray-600 focus:outline-none focus:border-[#325760] transition-colors"
              />
            </div>
            <div className="relative">
              <button
                onClick={() => setShowFilterMenu(!showFilterMenu)}
                className="flex items-center gap-2 bg-black/60 border border-[#325760]/30 rounded-lg px-4 py-3 text-white hover:border-[#325760] transition-colors"
              >
                <Filter size={20} />
                <span className="capitalize">{filterStatus}</span>
                <ChevronDown size={16} />
              </button>
              {showFilterMenu && (
                <div className="absolute top-full right-0 mt-2 bg-black/95 border border-[#325760]/30 rounded-lg overflow-hidden z-50">
                  {["all", "pending", "accepted", "declined"].map((status) => (
                    <button
                      key={status}
                      onClick={() => {
                        setFilterStatus(status as typeof filterStatus)
                        setShowFilterMenu(false)
                      }}
                      className={`block w-full px-4 py-2 text-left capitalize hover:bg-[#325760]/20 transition-colors ${
                        filterStatus === status ? "text-[#9a1c3a]" : "text-white"
                      }`}
                    >
                      {status}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Registrations List */}
          {loading ? (
            <div className="text-center py-12">
              <div className="w-8 h-8 border-2 border-[#325760] border-t-transparent rounded-full animate-spin mx-auto" />
              <p className="text-gray-500 mt-4">Loading registrations...</p>
            </div>
          ) : filteredRegistrations.length === 0 ? (
            <div className="text-center py-12 bg-black/60 border border-[#325760]/30 rounded-xl">
              <Users size={48} className="mx-auto text-gray-600 mb-4" />
              <p className="text-gray-500">No registrations found</p>
            </div>
          ) : (
            <div className="bg-black/60 backdrop-blur-sm border border-[#325760]/30 rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-[#325760]/30">
                      <th className="text-left px-6 py-4 text-sm uppercase tracking-wider text-gray-500">Name</th>
                      <th className="text-left px-6 py-4 text-sm uppercase tracking-wider text-gray-500">Email</th>
                      <th className="text-left px-6 py-4 text-sm uppercase tracking-wider text-gray-500">Status</th>
                      <th className="text-left px-6 py-4 text-sm uppercase tracking-wider text-gray-500">Date</th>
                      <th className="text-right px-6 py-4 text-sm uppercase tracking-wider text-gray-500">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredRegistrations.map((registration) => (
                      <tr
                        key={registration.id}
                        className="border-b border-[#325760]/20 hover:bg-[#325760]/10 transition-colors"
                      >
                        <td className="px-6 py-4">
                          <p className="text-white font-medium">{registration.full_name}</p>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-gray-400">{registration.email}</p>
                        </td>
                        <td className="px-6 py-4">
                          <span
                            className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                              registration.status === "accepted"
                                ? "bg-green-500/20 text-green-400"
                                : registration.status === "declined"
                                  ? "bg-[#9a1c3a]/20 text-[#9a1c3a]"
                                  : "bg-yellow-500/20 text-yellow-400"
                            }`}
                          >
                            {registration.status}
                          </span>
                        </td>
                        <td className="px-6 py-4">
                          <p className="text-gray-500 text-sm">
                            {new Date(registration.created_at).toLocaleDateString()}
                          </p>
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              onClick={() => setSelectedRegistration(registration)}
                              className="p-2 rounded-lg border border-[#325760]/30 hover:border-[#325760] hover:bg-[#325760]/20 transition-colors"
                              title="View Details"
                            >
                              <Eye size={18} className="text-[#325760]" />
                            </button>
                            <button
                              onClick={() => updateStatus(registration.id, "accepted")}
                              disabled={registration.status === "accepted"}
                              className={`p-2 rounded-lg border transition-colors ${
                                registration.status === "accepted"
                                  ? "border-green-500/50 bg-green-500/20 cursor-not-allowed"
                                  : "border-green-500/30 hover:border-green-500 hover:bg-green-500/20"
                              }`}
                              title="Accept"
                            >
                              <Check size={18} className="text-green-500" />
                            </button>
                            <button
                              onClick={() => updateStatus(registration.id, "declined")}
                              disabled={registration.status === "declined"}
                              className={`p-2 rounded-lg border transition-colors ${
                                registration.status === "declined"
                                  ? "border-[#9a1c3a]/50 bg-[#9a1c3a]/20 cursor-not-allowed"
                                  : "border-[#9a1c3a]/30 hover:border-[#9a1c3a] hover:bg-[#9a1c3a]/20"
                              }`}
                              title="Decline"
                            >
                              <X size={18} className="text-[#9a1c3a]" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </main>
      </div>

      {/* Details Modal */}
      <AnimatePresence>
        {selectedRegistration && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setSelectedRegistration(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-black border border-[#325760]/30 rounded-2xl p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto"
            >
              <div className="flex items-start justify-between mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-[#325760]">{selectedRegistration.full_name}</h2>
                  <p className="text-gray-500">{selectedRegistration.email}</p>
                </div>
                <button
                  onClick={() => setSelectedRegistration(null)}
                  className="p-2 rounded-lg border border-[#325760]/30 hover:border-[#9a1c3a] transition-colors"
                >
                  <X size={20} className="text-gray-400" />
                </button>
              </div>

              <div className="space-y-6">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-wider text-gray-500 mb-1">Phone Number</p>
                    <p className="text-white">{selectedRegistration.phone_number}</p>
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-wider text-gray-500 mb-1">Registration Status</p>
                    <span
                      className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-medium ${
                        selectedRegistration.status === "accepted"
                          ? "bg-green-500/20 text-green-400"
                          : selectedRegistration.status === "declined"
                            ? "bg-[#9a1c3a]/20 text-[#9a1c3a]"
                            : "bg-yellow-500/20 text-yellow-400"
                      }`}
                    >
                      {selectedRegistration.status}
                    </span>
                  </div>
                </div>

                <div>
                  <p className="text-sm uppercase tracking-wider text-gray-500 mb-1">Current Status</p>
                  <p className="text-white">
                    {formatStatus(selectedRegistration.current_status)}
                    {selectedRegistration.current_status_other && ` - ${selectedRegistration.current_status_other}`}
                  </p>
                </div>

                <div>
                  <p className="text-sm uppercase tracking-wider text-gray-500 mb-1">
                    Host/Hostess or Commercial Representative Experience
                  </p>
                  <p className="text-white">{selectedRegistration.has_host_experience ? "Yes" : "No"}</p>
                </div>

                <div>
                  <p className="text-sm uppercase tracking-wider text-gray-500 mb-1">Years of Experience</p>
                  <p className="text-white">{formatExperience(selectedRegistration.years_of_experience)}</p>
                </div>

                <div>
                  <p className="text-sm uppercase tracking-wider text-gray-500 mb-1">Main Objective</p>
                  <p className="text-white">
                    {formatObjective(selectedRegistration.main_objective)}
                    {selectedRegistration.main_objective_other && ` - ${selectedRegistration.main_objective_other}`}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-wider text-gray-500 mb-1">Registered On</p>
                    <p className="text-white">{new Date(selectedRegistration.created_at).toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm uppercase tracking-wider text-gray-500 mb-1">Last Updated</p>
                    <p className="text-white">{new Date(selectedRegistration.updated_at).toLocaleString()}</p>
                  </div>
                </div>

                <div className="flex gap-4 pt-6 border-t border-[#325760]/30">
                  <button
                    onClick={() => {
                      updateStatus(selectedRegistration.id, "accepted")
                    }}
                    disabled={selectedRegistration.status === "accepted"}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition-all ${
                      selectedRegistration.status === "accepted"
                        ? "bg-green-500/20 text-green-400 cursor-not-allowed"
                        : "bg-green-500 text-white hover:bg-green-600"
                    }`}
                  >
                    <Check size={20} />
                    Accept
                  </button>
                  <button
                    onClick={() => {
                      updateStatus(selectedRegistration.id, "declined")
                    }}
                    disabled={selectedRegistration.status === "declined"}
                    className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-lg font-semibold transition-all ${
                      selectedRegistration.status === "declined"
                        ? "bg-[#9a1c3a]/20 text-[#9a1c3a] cursor-not-allowed"
                        : "bg-[#9a1c3a] text-white hover:bg-[#7a1630]"
                    }`}
                  >
                    <X size={20} />
                    Decline
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
