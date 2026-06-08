
import React from 'react';
import { Calendar, Pill, Activity, AlertTriangle, ArrowUp, ArrowDown, Minus } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { getAlertLevelColor, formatDate, formatVitals } from '@/lib/patientWorkspaceUtils';

const OverviewTab = ({ patient, data }) => {
  if (!patient || !data) return null;

  const getTrendIcon = (trend) => {
    if (trend === 'up') return <ArrowUp className="w-3 h-3 text-destructive" />;
    if (trend === 'down') return <ArrowDown className="w-3 h-3 text-success" />;
    return <Minus className="w-3 h-3 text-muted-foreground" />;
  };

  return (
    <div className="space-y-6">
      {data.alerts?.length > 0 && (
        <div className="bg-muted/10 border border-border rounded-lg p-4">
          <div className="flex items-center gap-2 mb-3">
            <AlertTriangle className="w-5 h-5 text-warning" />
            <h3 className="font-semibold">Medical Alerts</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {data.alerts.map((alert) => (
              <Badge key={alert.id} variant="outline" className={getAlertLevelColor(alert.level)}>
                {alert.type}: {alert.value}
              </Badge>
            ))}
          </div>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
        <Card className="bg-card">
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs text-muted-foreground flex items-center gap-2"><Calendar className="w-4 h-4" /> Total Visits</CardTitle></CardHeader>
          <CardContent className="px-4 pb-4"><div className="text-2xl font-bold">{patient.summary?.totalVisits}</div></CardContent>
        </Card>
        <Card className="bg-card">
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs text-muted-foreground flex items-center gap-2"><Pill className="w-4 h-4" /> Active Rx</CardTitle></CardHeader>
          <CardContent className="px-4 pb-4"><div className="text-2xl font-bold">{patient.summary?.activePrescriptions}</div></CardContent>
        </Card>
        <Card className="bg-card">
          <CardHeader className="pb-2 pt-4 px-4"><CardTitle className="text-xs text-muted-foreground flex items-center gap-2"><Activity className="w-4 h-4" /> Open Labs</CardTitle></CardHeader>
          <CardContent className="px-4 pb-4"><div className="text-2xl font-bold">{patient.summary?.openLabOrders}</div></CardContent>
        </Card>
      </div>

      <div className="bg-card border border-border rounded-lg p-4">
        <h3 className="font-semibold mb-4">Latest Vitals</h3>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
          <div>
            <p className="text-xs text-muted-foreground mb-1">Blood Pressure</p>
            <p className="font-semibold flex items-center gap-1">{formatVitals(data.vitals?.bp, 'mmHg')} {getTrendIcon(data.vitals?.bpTrend)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Heart Rate</p>
            <p className="font-semibold flex items-center gap-1">{formatVitals(data.vitals?.heartRate, 'bpm')} {getTrendIcon(data.vitals?.hrTrend)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">SpO2</p>
            <p className="font-semibold flex items-center gap-1">{formatVitals(data.vitals?.oxygen, '%')} {getTrendIcon(data.vitals?.oxTrend)}</p>
          </div>
          <div>
            <p className="text-xs text-muted-foreground mb-1">Temperature</p>
            <p className="font-semibold flex items-center gap-1">{formatVitals(data.vitals?.temperature, '°F')} {getTrendIcon(data.vitals?.tempTrend)}</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OverviewTab;
