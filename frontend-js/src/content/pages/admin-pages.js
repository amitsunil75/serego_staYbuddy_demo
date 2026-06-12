"use client";

import { useState } from "react";
import { Monitor, Plus, Shield, CreditCard, Key, RefreshCw } from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { Button, Card, CardContent, CardHeader, Select, Switch, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TabsContent, TabsList, TabsTrigger } from "@/components/ui/primitives";
import { permissionModules, roles, defaultRolePermissions } from "@/lib/permissions";
import { systems, subscription, paymentHistory } from "@/lib/mock-data";
import { pmsSubscriptionPlans, pmsPayments, pmsGstSlabs } from "@/lib/pms-mock-data";
import { useAuthStore } from "@/store/auth-store";
import { ALL_SCREENS, resolveUserScreens } from "@/lib/screen-access";
import { MaterioFormDialog } from "@/components/forms/materio-add-dialog";
import { licenseFormFields, mpinFormFields, systemFormFields } from "@/lib/form-configs";
import { useToastStore } from "@/store/toast-store";

export function SystemsPage() {
  const [dialogOpen, setDialogOpen] = useState(false);
  const [systemList, setSystemList] = useState(systems);

  return (
    <>
      <AdminHeader
        title="System Management"
        description="Manage hotel front-office systems and workstations"
        action={
          <Button size="sm" onClick={() => setDialogOpen(true)}>
            <Plus className="mr-2 size-4" />Add System
          </Button>
        }
      />
      <Card>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>System</TableHead><TableHead>Branch</TableHead><TableHead>Computer</TableHead>
                <TableHead>IP</TableHead><TableHead>TeamViewer</TableHead><TableHead>Version</TableHead><TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {systemList.map((s) => (
                <TableRow key={s.id}>
                  <TableCell><div className="flex items-center gap-2"><Monitor className="size-4 text-[#A3AED0]" /><span className="font-medium">{s.systemName}</span></div></TableCell>
                  <TableCell>{s.branchName}</TableCell><TableCell className="font-mono text-xs">{s.computerName}</TableCell>
                  <TableCell className="font-mono text-xs">{s.ipAddress}</TableCell><TableCell className="font-mono text-xs">{s.teamViewerId}</TableCell>
                  <TableCell>{s.appVersion}</TableCell><TableCell><StatusBadge status={s.status} /></TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <MaterioFormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title="Add System"
        description="Register a front-office workstation"
        fields={systemFormFields}
        submitLabel="Register System"
        onSubmit={(v) => {
          setSystemList((prev) => [...prev, {
            id: `SYS-${Date.now().toString().slice(-4)}`,
            ...v,
            appVersion: "2.4.1",
            status: "Online",
          }]);
        }}
      />
    </>
  );
}

export function SettingsPage() {
  const toast = useToastStore((s) => s.show);
  const [tab, setTab] = useState("subscription");
  const [licenseOpen, setLicenseOpen] = useState(false);
  const [licenseKey, setLicenseKey] = useState("SB-ENT-2025-XXXX-XXXX-XXXX-ABCD");
  const [autoRenew, setAutoRenew] = useState(subscription.autoRenewal);
  return (
    <>
      <AdminHeader title="Settings" description="Subscription, license keys, payments, auto-renewal" />
      <TabsList>
        {["plans", "subscription", "license", "payments", "renewal"].map((t) => (
          <TabsTrigger key={t} value={t} activeTab={tab} onTabChange={setTab}>{t.charAt(0).toUpperCase() + t.slice(1)}</TabsTrigger>
        ))}
      </TabsList>
      <TabsContent value="plans" activeTab={tab}>
        <Card><CardContent className="p-0">
          <Table>
            <TableHeader><TableRow><TableHead>Plan</TableHead><TableHead>Price</TableHead><TableHead>Rooms</TableHead><TableHead>Restaurant</TableHead></TableRow></TableHeader>
            <TableBody>{pmsSubscriptionPlans.map((p) => (
              <TableRow key={p.id}><TableCell>{p.name}</TableCell><TableCell>{p.price}</TableCell><TableCell>{p.rooms}</TableCell><TableCell>{p.restaurant ? "Yes" : "No"}</TableCell></TableRow>
            ))}</TableBody>
          </Table>
        </CardContent></Card>
      </TabsContent>
      <TabsContent value="subscription" activeTab={tab}>
        <Card className="p-6">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <div className="rounded-lg border p-3"><p className="text-xs text-[#A3AED0]">Status</p><StatusBadge status={subscription.status} type="subscription" /></div>
            <div className="rounded-lg border p-3"><p className="text-xs text-[#A3AED0]">Plan</p><p className="font-semibold">{subscription.plan}</p></div>
            <div className="rounded-lg border p-3"><p className="text-xs text-[#A3AED0]">Start</p><p className="font-semibold">{subscription.startDate}</p></div>
            <div className="rounded-lg border p-3"><p className="text-xs text-[#A3AED0]">End</p><p className="font-semibold">{subscription.endDate}</p></div>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <Button size="sm" onClick={() => toast("Subscription renewed for 1 year")}><RefreshCw className="mr-2 size-4" />Renew</Button>
            <Button size="sm" variant="outline" onClick={() => toast("Upgrade plan — contact sales@staybuddy.in")}>Upgrade Plan</Button>
          </div>
        </Card>
      </TabsContent>
      <TabsContent value="license" activeTab={tab}>
        <Card className="p-6">
          <div className="flex items-center gap-2"><Key className="size-4" /><h3 className="font-semibold">License Key</h3></div>
          <p className="mt-3 font-mono text-sm">{licenseKey}</p>
          <Button size="sm" className="mt-4" onClick={() => setLicenseOpen(true)}>Activate New License</Button>
        </Card>
      </TabsContent>
      <TabsContent value="payments" activeTab={tab}>
        <Card><CardContent className="p-0">
          <Table>
            <TableHeader><TableRow><TableHead>Date</TableHead><TableHead>Plan</TableHead><TableHead>Method</TableHead><TableHead>Amount</TableHead><TableHead>Status</TableHead></TableRow></TableHeader>
            <TableBody>{paymentHistory.map((p) => (
              <TableRow key={p.id}><TableCell>{p.date}</TableCell><TableCell>{p.plan}</TableCell><TableCell>{p.method}</TableCell><TableCell>₹{p.amount.toLocaleString()}</TableCell><TableCell>{p.status}</TableCell></TableRow>
            ))}</TableBody>
          </Table>
        </CardContent></Card>
      </TabsContent>
      <TabsContent value="renewal" activeTab={tab}>
        <Switch
          label="Enable Auto Renewal"
          description={`Renew automatically on ${subscription.endDate}`}
          checked={autoRenew}
          onChange={(v) => { setAutoRenew(v); toast(v ? "Auto-renewal enabled" : "Auto-renewal disabled"); }}
        />
      </TabsContent>

      <MaterioFormDialog
        open={licenseOpen}
        onOpenChange={setLicenseOpen}
        title="Activate License"
        description="Enter your StayBuddy enterprise license key"
        fields={licenseFormFields}
        submitLabel="Activate"
        successMessage="License activated successfully"
        onSubmit={(v) => setLicenseKey(v.licenseKey)}
      />
    </>
  );
}

export function SecurityPage() {
  const [twoFa, setTwoFa] = useState(true);
  return (
    <>
      <AdminHeader title="Security" description="2FA, password policy, session timeout, IP restriction" />
      <div className="space-y-4">
        <Switch label="Two-Factor Authentication" description="Require OTP for sensitive actions" checked={twoFa} onChange={setTwoFa} />
        <Card className="p-6 space-y-4">
          <div><p className="text-sm font-medium">Session Timeout</p><p className="text-sm text-[#707EAE]">30 minutes of inactivity</p></div>
          <div><p className="text-sm font-medium">Password Policy</p><p className="text-sm text-[#707EAE]">Strong — min 8 chars, mixed case</p></div>
          <Switch label="IP Restriction" description="Limit access to hotel network" checked={false} onChange={() => {}} />
          <Switch label="Device Approval" description="Require approval for new device logins" checked={true} onChange={() => {}} />
        </Card>
      </div>
    </>
  );
}

export function PermissionsPage() {
  const toast = useToastStore((s) => s.show);
  const [selectedRole, setSelectedRole] = useState("Manager");
  const [permissions, setPermissions] = useState(defaultRolePermissions.Manager || []);

  function togglePermission(perm) {
    setPermissions((prev) => prev.includes(perm) ? prev.filter((p) => p !== perm) : [...prev, perm]);
  }

  return (
    <>
      <AdminHeader title="User Privileges & Permissions" description="Role-based access control with module-level permissions" />
      <div className="mb-6 flex flex-wrap items-center gap-4">
        <Shield className="size-5 text-[#4318FF]" />
        <Select value={selectedRole} onChange={(r) => { setSelectedRole(r); setPermissions(defaultRolePermissions[r] || []); }} options={roles.map((r) => ({ value: r, label: r }))} />
        <span className="rounded-full bg-[#F4F7FE] px-3 py-1 text-sm font-semibold text-[#4318FF]">{permissions.length} permissions</span>
        <Button size="sm" onClick={() => toast(`Permissions saved for ${selectedRole} role`)}>Save Permissions</Button>
      </div>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        {Object.entries(permissionModules).map(([key, mod]) => (
          <Card key={key}>
            <CardHeader><h3 className="text-sm font-semibold">{mod.label}</h3></CardHeader>
            <CardContent className="space-y-2">
              {mod.permissions.map((perm) => (
                <label key={perm} className="flex cursor-pointer items-center gap-2 text-sm">
                  <input type="checkbox" checked={permissions.includes(perm)} onChange={() => togglePermission(perm)} className="accent-[#4318FF]" />
                  {perm}
                </label>
              ))}
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  );
}

export function PaymentsPage() {
  const [tab, setTab] = useState("payments");
  return (
    <>
      <AdminHeader title="Payments & GST" description="UPI, Razorpay, refunds, and GST compliance" />
      <TabsList>
        {["payments", "gst"].map((t) => <TabsTrigger key={t} value={t} activeTab={tab} onTabChange={setTab}>{t.toUpperCase()}</TabsTrigger>)}
      </TabsList>
      <TabsContent value="payments" activeTab={tab}>
        <Card><CardContent className="p-0">
          <Table>
            <TableHeader><TableRow><TableHead>ID</TableHead><TableHead>Reservation</TableHead><TableHead>Method</TableHead><TableHead>Amount</TableHead><TableHead>Status</TableHead><TableHead>Date</TableHead></TableRow></TableHeader>
            <TableBody>{pmsPayments.map((p) => (
              <TableRow key={p.id}><TableCell>{p.id}</TableCell><TableCell>{p.reservation}</TableCell><TableCell>{p.method}</TableCell><TableCell>₹{p.amount}</TableCell><TableCell><StatusBadge status={p.status} /></TableCell><TableCell>{p.date}</TableCell></TableRow>
            ))}</TableBody>
          </Table>
        </CardContent></Card>
      </TabsContent>
      <TabsContent value="gst" activeTab={tab}>
        <Card><CardContent className="p-0">
          <Table>
            <TableHeader><TableRow><TableHead>Band</TableHead><TableHead>GST Rate</TableHead><TableHead>CGST</TableHead><TableHead>SGST</TableHead><TableHead>Notes</TableHead></TableRow></TableHeader>
            <TableBody>{pmsGstSlabs.map((s, i) => (
              <TableRow key={i}><TableCell>{s.tariffBand}</TableCell><TableCell>{s.gstRate}</TableCell><TableCell>{s.cgst}</TableCell><TableCell>{s.sgst}</TableCell><TableCell>{s.notes}</TableCell></TableRow>
            ))}</TableBody>
          </Table>
        </CardContent></Card>
      </TabsContent>
    </>
  );
}

export function ProfilePage() {
  const user = useAuthStore((s) => s.user);
  const screens = resolveUserScreens(user?.role, user?.allowedScreens);
  const [mpinOpen, setMpinOpen] = useState(false);

  return (
    <>
      <AdminHeader title="Profile Settings" description="Account details and MPIN management" />
      <Card className="p-6">
        <div className="flex items-center gap-4">
          <div className="flex size-16 items-center justify-center rounded-2xl bg-[#F4F7FE] text-2xl font-bold text-[#4318FF]">{user?.fullName?.[0]}</div>
          <div>
            <h2 className="text-xl font-bold">{user?.fullName}</h2>
            <p className="text-[#707EAE]">@{user?.username} · {user?.role}</p>
          </div>
        </div>
        <div className="mt-6 grid gap-3 sm:grid-cols-2">
          <div className="rounded-xl bg-[#F4F7FE] p-4"><p className="text-xs text-[#A3AED0]">Email</p><p className="font-medium">{user?.email}</p></div>
          <div className="rounded-xl bg-[#F4F7FE] p-4"><p className="text-xs text-[#A3AED0]">Mobile</p><p className="font-medium">{user?.mobile}</p></div>
          <div className="rounded-xl bg-[#F4F7FE] p-4"><p className="text-xs text-[#A3AED0]">Designation</p><p className="font-medium">{user?.designation}</p></div>
          <div className="rounded-xl bg-[#F4F7FE] p-4"><p className="text-xs text-[#A3AED0]">Screens Access</p><p className="font-medium">{screens.length} modules</p></div>
        </div>
        <Button className="mt-6" variant="outline" onClick={() => setMpinOpen(true)}>Change MPIN</Button>
      </Card>

      <MaterioFormDialog
        open={mpinOpen}
        onOpenChange={setMpinOpen}
        title="Change MPIN"
        description="Update your 4-digit sign-in PIN"
        fields={mpinFormFields}
        submitLabel="Update MPIN"
        successMessage="MPIN updated successfully"
        onSubmit={() => {}}
      />
    </>
  );
}

export function DevThemePage() {
  const swatches = [
    { name: "Primary", hex: "#8C57FF" }, { name: "Primary Dark", hex: "#4318FF" },
    { name: "Text Dark", hex: "#2B3674" }, { name: "Body BG", hex: "#F4F5FA" },
    { name: "Success", hex: "#05CD99" }, { name: "Warning", hex: "#FFCE20" }, { name: "Danger", hex: "#EE5D50" },
  ];
  return (
    <>
      <AdminHeader title="Design System" description="StayBuddy color tokens and UI primitives" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {swatches.map((s) => (
          <Card key={s.name} className="overflow-hidden">
            <div className="h-20" style={{ backgroundColor: s.hex }} />
            <CardContent className="p-4"><p className="font-semibold">{s.name}</p><p className="font-mono text-sm text-[#707EAE]">{s.hex}</p></CardContent>
          </Card>
        ))}
      </div>
      <Card className="mt-6 p-6">
        <h3 className="font-semibold">Components</h3>
        <div className="mt-4 flex flex-wrap gap-3">
          <Button>Primary</Button><Button variant="outline">Outline</Button><Button variant="ghost">Ghost</Button>
          <StatusBadge status="Active" /><StatusBadge status="Pending" /><StatusBadge status="Offline" />
        </div>
      </Card>
    </>
  );
}
