
import React, { useState, useMemo, useEffect } from 'react';
import { 
  ChevronDown, ChevronUp, ChevronsUpDown, MoreVertical, Search, 
  Eye, Edit, FileText, Calendar, Pill, FlaskConical, UserPlus, LogOut, 
  Trash2, XCircle, Copy, Check, Filter
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import {
  DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, 
  DropdownMenuSeparator, DropdownMenuLabel, DropdownMenuSub, DropdownMenuSubTrigger, DropdownMenuSubContent, DropdownMenuPortal
} from '@/components/ui/dropdown-menu';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '@/components/ui/use-toast';
import { usePatientFilter } from '@/contexts/PatientFilterContext';
import { useUser } from '@/contexts/UserContext';
import { canEditDiagnosis, canEditRiskLevel, canEditStatus } from '@/lib/patientPermissions';
import { AlertCircle, Activity } from 'lucide-react';

const STATUS_OPTIONS = ['Registered', 'Active', 'Checked-In', 'In Consultation', 'Follow-Up Pending', 'Recovering', 'Admitted', 'ICU', 'Critical', 'Discharged', 'Inactive'];
const RISK_OPTIONS = ['Low', 'Medium', 'High', 'Emergency'];
const BLOOD_TYPES = ['A+', 'A-', 'B+', 'B-', 'AB+', 'AB-', 'O+', 'O-', 'Unknown'];

const PatientTable = ({ patients: initialPatients, onPatientSelect, onAction, onStatusUpdate, onRiskUpdate, onDiagnosisUpdate, onPatientUpdate }) => {
  const [sortConfig, setSortConfig] = useState({ key: null, direction: 'asc' });
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const [copiedUhid, setCopiedUhid] = useState(null);
  const [patients, setPatients] = useState(initialPatients);
  
  const { toast } = useToast();
  const { activeCard, searchQuery, setSearchQuery, clearFilters } = usePatientFilter();
  const { currentUser } = useUser();
  const userRole = currentUser?.role;

  useEffect(() => {
    setPatients(initialPatients);
  }, [initialPatients]);

  const handleCopy = (e, text) => {
    e.stopPropagation();
    navigator.clipboard.writeText(text);
    setCopiedUhid(text);
    toast({ 
      title: "Copied!",
      description: `UHID ${text} copied to clipboard.` 
    });
    setTimeout(() => setCopiedUhid(null), 2000);
  };

  const handleAction = (e, actionType, patient) => {
    e.stopPropagation();
    if (onAction) onAction(actionType, patient);
  };

  const handleStatusChange = (e, patient, newStatus) => {
    e.stopPropagation();
    if (!canEditStatus(userRole)) return toast({ variant: "destructive", description: "Permission denied." });
    
    // Update local state immediately for fast UI
    const updated = patients.map(p => p.id === patient.id ? { ...p, status: newStatus } : p);
    setPatients(updated);
    if (onStatusUpdate) onStatusUpdate(patient, newStatus);
    
    toast({
      title: "Status updated",
      description: `Patient status changed to ${newStatus}`,
    });
  };

  const handleRiskChange = (e, patient, newRisk) => {
    e.stopPropagation();
    if (!canEditRiskLevel(userRole)) return toast({ variant: "destructive", description: "Permission denied." });
    if (onRiskUpdate) onRiskUpdate(patient, newRisk);
  };

  const handleBloodTypeChange = (patient, newBloodType) => {
    const updatedPatient = { ...patient, bloodGroup: newBloodType };
    const updatedList = patients.map(p => p.id === patient.id ? updatedPatient : p);
    setPatients(updatedList);
    
    // Optional: propagate up to sync localStorage
    if (onPatientUpdate) onPatientUpdate(updatedPatient);
    
    toast({
      title: "Blood Type updated",
      description: `Blood type set to ${newBloodType}`,
    });
  };

  const handleSort = (key) => {
    let direction = 'asc';
    if (sortConfig.key === key && sortConfig.direction === 'asc') direction = 'desc';
    setSortConfig({ key, direction });
  };

  const filteredAndSortedPatients = useMemo(() => {
    let filtered = [...patients];
    
    // 1. Active Card Filter
    if (activeCard && activeCard !== 'all') {
      if (activeCard === 'active') filtered = filtered.filter(p => ['Active', 'Recovering', 'In Consultation'].includes(p.status));
      else if (activeCard === 'critical') filtered = filtered.filter(p => ['Critical', 'ICU', 'Emergency'].includes(p.status) || p.riskLevel === 'Emergency');
      else if (activeCard === 'new') filtered = filtered.slice(0, 20);
      else if (activeCard === 'admitted') filtered = filtered.filter(p => p.status === 'Admitted');
      else if (activeCard === 'discharged') filtered = filtered.filter(p => p.status === 'Discharged');
      else if (activeCard === 'labs') filtered = filtered.filter(p => p.pendingLabReports > 0);
    }

    // 2. Search Query Filter
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      filtered = filtered.filter(patient => 
        patient.name?.toLowerCase().includes(q) ||
        patient.uhid?.toLowerCase().includes(q) ||
        patient.phone?.toLowerCase().includes(q) ||
        patient.email?.toLowerCase().includes(q) ||
        patient.diagnosis?.toLowerCase().includes(q) ||
        patient.doctor?.toLowerCase().includes(q)
      );
    }

    // 3. Sorting
    if (sortConfig.key) {
      filtered.sort((a, b) => {
        let valA = a[sortConfig.key] || '';
        let valB = b[sortConfig.key] || '';
        
        if (typeof valA === 'string') valA = valA.toLowerCase();
        if (typeof valB === 'string') valB = valB.toLowerCase();
        
        if (valA < valB) return sortConfig.direction === 'asc' ? -1 : 1;
        if (valA > valB) return sortConfig.direction === 'asc' ? 1 : -1;
        return 0;
      });
    }
    
    return filtered;
  }, [patients, sortConfig, searchQuery, activeCard]);

  const paginatedPatients = useMemo(() => {
    const startIndex = (currentPage - 1) * rowsPerPage;
    return filteredAndSortedPatients.slice(startIndex, startIndex + rowsPerPage);
  }, [filteredAndSortedPatients, currentPage, rowsPerPage]);

  const totalPages = Math.ceil(filteredAndSortedPatients.length / rowsPerPage);

  const getStatusBadge = (status) => {
    const st = status?.toLowerCase() || '';
    if (['active', 'recovering'].includes(st)) return 'bg-success/15 text-success border-success/30';
    if (['critical', 'emergency', 'icu'].includes(st)) return 'bg-destructive/15 text-destructive border-destructive/30';
    if (['admitted', 'checked-in', 'in consultation'].includes(st)) return 'bg-orange-500/15 text-orange-600 border-orange-500/30';
    if (['follow-up pending'].includes(st)) return 'bg-warning/15 text-warning border-warning/30';
    return 'bg-muted text-muted-foreground border-border';
  };

  const getRiskBadge = (risk) => {
    const r = risk?.toLowerCase() || '';
    if (r === 'low') return 'bg-success/15 text-success border-success/30';
    if (r === 'medium') return 'bg-warning/15 text-warning border-warning/30';
    if (r === 'high') return 'bg-red-500/15 text-red-500 border-red-500/30';
    if (r === 'emergency') return 'bg-destructive/15 text-destructive border-destructive/30';
    return 'bg-muted text-muted-foreground border-border';
  };

  const SortIcon = ({ column }) => {
    if (sortConfig.key !== column) return <ChevronsUpDown className="w-3 h-3 ml-1 opacity-50" />;
    return sortConfig.direction === 'asc' ? <ChevronUp className="w-3 h-3 ml-1 text-primary" /> : <ChevronDown className="w-3 h-3 ml-1 text-primary" />;
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-col sm:flex-row gap-4 items-start sm:items-center justify-between bg-card p-4 rounded-xl border border-border shadow-sm">
        <div className="flex-1 w-full max-w-md relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
          <Input 
            placeholder="Search by name, UHID, phone, diagnosis, doctor..." 
            value={searchQuery} 
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }} 
            className="pl-10" 
          />
        </div>
        
        <div className="flex items-center gap-2 w-full sm:w-auto">
          <Button variant="outline" className="gap-2">
            <Filter className="w-4 h-4" /> Advanced Filters
          </Button>
          {(searchQuery || (activeCard && activeCard !== 'all')) && (
            <Button variant="ghost" onClick={() => { clearFilters(); setCurrentPage(1); }} className="text-destructive hover:text-destructive hover:bg-destructive/10">
              <XCircle className="w-4 h-4 mr-2" /> Clear All Filters
            </Button>
          )}
        </div>
      </div>

      <div className="border border-border rounded-lg overflow-hidden bg-card shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="bg-muted/50 text-muted-foreground uppercase text-xs font-semibold border-b border-border select-none">
              <tr>
                <th className="px-4 py-3 cursor-pointer hover:bg-muted" onClick={() => handleSort('name')}>
                  <div className="flex items-center">Patient <SortIcon column="name" /></div>
                </th>
                <th className="px-4 py-3 cursor-pointer hover:bg-muted" onClick={() => handleSort('uhid')}>
                  <div className="flex items-center">UHID <SortIcon column="uhid" /></div>
                </th>
                <th className="px-4 py-3 cursor-pointer hover:bg-muted" onClick={() => handleSort('age')}>
                  <div className="flex items-center">Age / Sex <SortIcon column="age" /></div>
                </th>
                <th className="px-4 py-3">Blood Type</th>
                <th className="px-4 py-3">Diagnosis</th>
                <th className="px-4 py-3 cursor-pointer hover:bg-muted" onClick={() => handleSort('status')}>
                  <div className="flex items-center">Status <SortIcon column="status" /></div>
                </th>
                <th className="px-4 py-3 cursor-pointer hover:bg-muted" onClick={() => handleSort('riskLevel')}>
                  <div className="flex items-center">Risk Level <SortIcon column="riskLevel" /></div>
                </th>
                <th className="px-4 py-3 cursor-pointer hover:bg-muted" onClick={() => handleSort('lastVisit')}>
                  <div className="flex items-center">Last Visit <SortIcon column="lastVisit" /></div>
                </th>
                <th className="px-4 py-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border">
              <AnimatePresence mode="popLayout">
                {paginatedPatients.length > 0 ? paginatedPatients.map((patient) => (
                  <motion.tr 
                    key={patient.id} 
                    layout 
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    exit={{ opacity: 0 }} 
                    className="hover:bg-muted/50 cursor-pointer group transition-colors" 
                    onClick={() => onPatientSelect(patient)}
                  >
                    
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={patient.avatar} alt={patient.name} className="w-9 h-9 rounded-full object-cover border border-border" />
                        <div className="flex flex-col"><span className="font-semibold text-foreground">{patient.name}</span><span className="text-xs text-muted-foreground">{patient.phone}</span></div>
                      </div>
                    </td>
                    
                    <td className="px-4 py-3 font-mono text-sm text-foreground">
                      <div className="flex items-center gap-2 group/uhid">
                        {patient.uhid}
                        <button onClick={(e) => handleCopy(e, patient.uhid)} className="text-muted-foreground hover:text-primary opacity-0 group-hover/uhid:opacity-100 transition-opacity" title="Copy UHID">
                          {copiedUhid === patient.uhid ? <Check className="w-4 h-4 text-success" /> : <Copy className="w-4 h-4" />}
                        </button>
                      </div>
                    </td>
                    
                    <td className="px-4 py-3 text-foreground whitespace-nowrap">{patient.age}y / {patient.gender}</td>
                    
                    <td className="px-4 py-3" onClick={(e) => e.stopPropagation()}>
                      <Select value={patient.bloodGroup || 'Unknown'} onValueChange={(val) => handleBloodTypeChange(patient, val)}>
                        <SelectTrigger className="h-7 w-24 text-xs bg-primary/5 text-primary border-primary/20 focus:ring-0">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {BLOOD_TYPES.map(bt => <SelectItem key={bt} value={bt} className="text-xs">{bt}</SelectItem>)}
                        </SelectContent>
                      </Select>
                    </td>
                    
                    <td className="px-4 py-3 text-foreground max-w-[150px] truncate hover:text-primary transition-colors cursor-pointer" 
                        onClick={(e) => { e.stopPropagation(); if (canEditDiagnosis(userRole)) onDiagnosisUpdate(patient); else toast({description:"Permission Denied", variant:"destructive"}); }}
                        title="Click to update diagnosis">
                      {patient.diagnosis || 'None'}
                    </td>
                    
                    <td className="px-4 py-3 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getStatusBadge(patient.status)} hover:opacity-80 transition-opacity`}>
                            {patient.status}
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Update Status</DropdownMenuLabel>
                          {STATUS_OPTIONS.map(opt => (
                            <DropdownMenuItem key={opt} onClick={(e) => handleStatusChange(e, patient, opt)}>
                              <div className={`w-2 h-2 rounded-full mr-2 ${getStatusBadge(opt).split(' ')[0]}`} />
                              {opt}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>
                    
                    <td className="px-4 py-3 whitespace-nowrap" onClick={(e) => e.stopPropagation()}>
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <button className={`px-2.5 py-1 rounded-full text-xs font-medium border ${getRiskBadge(patient.riskLevel)} hover:opacity-80 transition-opacity`}>
                            {patient.riskLevel} Risk
                          </button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Update Risk Level</DropdownMenuLabel>
                          {RISK_OPTIONS.map(opt => (
                            <DropdownMenuItem key={opt} onClick={(e) => handleRiskChange(e, patient, opt)}>
                              <div className={`w-2 h-2 rounded-full mr-2 ${getRiskBadge(opt).split(' ')[0]}`} />
                              {opt}
                            </DropdownMenuItem>
                          ))}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </td>

                    <td className="px-4 py-3 text-foreground" onClick={(e) => { e.stopPropagation(); onAction('appointment', patient); }}>
                      <div className="flex flex-col hover:text-primary cursor-pointer transition-colors">
                        <span className="whitespace-nowrap">{patient.lastVisit}</span>
                        <span className="text-xs text-muted-foreground truncate max-w-[120px]">{patient.doctor}</span>
                      </div>
                    </td>
                    
                    <td className="px-4 py-3 text-right" onClick={(e) => e.stopPropagation()}>
                      <div className="flex items-center justify-end gap-1">
                        <Button variant="ghost" size="icon" onClick={() => onPatientSelect(patient)} className="h-8 w-8 text-muted-foreground hover:text-primary"><Eye className="w-4 h-4" /></Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild><Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-foreground"><MoreVertical className="w-4 h-4" /></Button></DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-56">
                            <DropdownMenuItem onClick={() => onPatientSelect(patient)}><Eye className="w-4 h-4 mr-2" /> View Patient</DropdownMenuItem>
                            <DropdownMenuItem onClick={(e) => handleAction(e, 'edit', patient)}><Edit className="w-4 h-4 mr-2" /> Edit Patient</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={(e) => { e.stopPropagation(); onDiagnosisUpdate(patient); }}><FileText className="w-4 h-4 mr-2" /> Update Diagnosis</DropdownMenuItem>
                            
                            <DropdownMenuSub>
                              <DropdownMenuSubTrigger><Activity className="w-4 h-4 mr-2" /> Change Status</DropdownMenuSubTrigger>
                              <DropdownMenuPortal>
                                <DropdownMenuSubContent>
                                  {STATUS_OPTIONS.map(opt => <DropdownMenuItem key={opt} onClick={(e) => handleStatusChange(e, patient, opt)}>{opt}</DropdownMenuItem>)}
                                </DropdownMenuSubContent>
                              </DropdownMenuPortal>
                            </DropdownMenuSub>

                            <DropdownMenuSub>
                              <DropdownMenuSubTrigger><AlertCircle className="w-4 h-4 mr-2" /> Update Risk Level</DropdownMenuSubTrigger>
                              <DropdownMenuPortal>
                                <DropdownMenuSubContent>
                                  {RISK_OPTIONS.map(opt => <DropdownMenuItem key={opt} onClick={(e) => handleRiskChange(e, patient, opt)}>{opt}</DropdownMenuItem>)}
                                </DropdownMenuSubContent>
                              </DropdownMenuPortal>
                            </DropdownMenuSub>
                            
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={(e) => handleAction(e, 'appointment', patient)}><Calendar className="w-4 h-4 mr-2" /> Book Appointment</DropdownMenuItem>
                            <DropdownMenuItem onClick={(e) => handleAction(e, 'prescription', patient)}><Pill className="w-4 h-4 mr-2" /> Create Prescription</DropdownMenuItem>
                            <DropdownMenuItem onClick={(e) => handleAction(e, 'upload', patient)}><FlaskConical className="w-4 h-4 mr-2" /> Upload Report</DropdownMenuItem>
                            <DropdownMenuItem onClick={(e) => handleAction(e, 'clinicalNote', patient)}><FileText className="w-4 h-4 mr-2" /> Add Clinical Note</DropdownMenuItem>
                            <DropdownMenuItem onClick={(e) => handleAction(e, 'invoice', patient)}><FileText className="w-4 h-4 mr-2" /> Generate Invoice</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={(e) => handleAction(e, 'admit', patient)}><UserPlus className="w-4 h-4 mr-2" /> Admit Patient</DropdownMenuItem>
                            <DropdownMenuItem onClick={(e) => handleAction(e, 'discharge', patient)}><LogOut className="w-4 h-4 mr-2" /> Discharge Patient</DropdownMenuItem>
                            <DropdownMenuSeparator />
                            <DropdownMenuItem onClick={(e) => handleAction(e, 'delete', patient)} className="text-destructive focus:bg-destructive/10"><Trash2 className="w-4 h-4 mr-2" /> Delete Patient</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </td>
                  </motion.tr>
                )) : (
                  <tr>
                    <td colSpan={9} className="px-4 py-8 text-center text-muted-foreground">
                      No patients found matching your filters.
                    </td>
                  </tr>
                )}
              </AnimatePresence>
            </tbody>
          </table>
        </div>
        
        {/* Pagination */}
        <div className="flex items-center justify-between px-4 py-3 border-t border-border bg-muted/30">
          <div className="text-sm text-muted-foreground">
            Showing <span className="font-medium text-foreground">{filteredAndSortedPatients.length === 0 ? 0 : Math.min(filteredAndSortedPatients.length, (currentPage - 1) * rowsPerPage + 1)}</span> to <span className="font-medium text-foreground">{Math.min(filteredAndSortedPatients.length, currentPage * rowsPerPage)}</span> of <span className="font-medium text-foreground">{filteredAndSortedPatients.length}</span> patients
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="text-sm text-muted-foreground">Rows per page</span>
              <Select value={rowsPerPage.toString()} onValueChange={(v) => { setRowsPerPage(Number(v)); setCurrentPage(1); }}>
                <SelectTrigger className="w-[70px] h-8"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="10">10</SelectItem>
                  <SelectItem value="25">25</SelectItem>
                  <SelectItem value="50">50</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="flex items-center gap-1">
              <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setCurrentPage(p => Math.max(1, p - 1))} disabled={currentPage <= 1}>
                <ChevronDown className="w-4 h-4 rotate-90" />
              </Button>
              <div className="text-sm px-2 text-muted-foreground">Page {currentPage} of {Math.max(1, totalPages)}</div>
              <Button variant="outline" size="icon" className="h-8 w-8" onClick={() => setCurrentPage(p => Math.min(totalPages, p + 1))} disabled={currentPage >= totalPages || totalPages === 0}>
                <ChevronDown className="w-4 h-4 -rotate-90" />
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PatientTable;
