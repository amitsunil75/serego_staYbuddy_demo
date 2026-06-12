"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { AdminHeader } from "@/components/admin/AdminHeader";
import { fieldsFromColumns, MaterioAddDialog } from "@/components/forms/materio-add-dialog";
import { Button, Card, CardContent, CardHeader, Table, TableBody, TableCell, TableHead, TableHeader, TableRow, TabsContent, TabsList, TabsTrigger } from "@/components/ui/primitives";

export function ModulePageShell({ title, description, tabs }) {
  const [activeTab, setActiveTab] = useState(tabs[0]?.id);
  const [tabData, setTabData] = useState(() =>
    Object.fromEntries(tabs.map((t) => [t.id, [...(t.data || [])]]))
  );
  const [dialogTab, setDialogTab] = useState(null);

  function handleSubmit(values) {
    const tab = dialogTab;
    if (!tab) return;
    const row = tab.mapSubmit
      ? tab.mapSubmit(values)
      : { ...values, status: values.status || "Active" };
    setTabData((prev) => ({
      ...prev,
      [tab.id]: [...(prev[tab.id] || []), row],
    }));
  }

  return (
    <>
      <AdminHeader title={title} description={description} />
      <div className="space-y-4 pb-8">
        <TabsList>
          {tabs.map((tab) => (
            <TabsTrigger key={tab.id} value={tab.id} activeTab={activeTab} onTabChange={setActiveTab}>
              {tab.label}
            </TabsTrigger>
          ))}
        </TabsList>

        {tabs.map((tab) => (
          <TabsContent key={tab.id} value={tab.id} activeTab={activeTab}>
            {tab.addLabel && (
              <div className="mb-4 flex justify-end">
                <Button size="sm" onClick={() => setDialogTab(tab)}>
                  <Plus className="mr-2 size-4" />
                  {tab.addLabel}
                </Button>
              </div>
            )}
            <Card>
              <CardHeader>
                <h3 className="text-base font-semibold text-[#2B3674]">{tab.label}</h3>
                {tab.description && <p className="mt-1 text-sm text-[#707EAE]">{tab.description}</p>}
              </CardHeader>
              <CardContent className="p-0">
                <Table>
                  <TableHeader>
                    <TableRow>
                      {tab.columns.map((col) => (
                        <TableHead key={col.key}>{col.header}</TableHead>
                      ))}
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {(tabData[tab.id] || []).map((row, idx) => (
                      <TableRow key={row.id || idx}>
                        {tab.columns.map((col) => (
                          <TableCell key={col.key}>
                            {col.render ? col.render(row) : String(row[col.key] ?? "—")}
                          </TableCell>
                        ))}
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </CardContent>
            </Card>
          </TabsContent>
        ))}
      </div>

      {dialogTab && (
        <MaterioAddDialog
          open={Boolean(dialogTab)}
          onOpenChange={(open) => !open && setDialogTab(null)}
          title={dialogTab.addLabel ?? "Add"}
          description={dialogTab.formDescription}
          stepLabels={dialogTab.formStepLabels}
          fields={
            dialogTab.formFields ??
            fieldsFromColumns(
              dialogTab.columns.map((c) => ({ key: String(c.key), header: c.header }))
            )
          }
          submitLabel={dialogTab.submitLabel || "Save"}
          onSubmit={handleSubmit}
        />
      )}
    </>
  );
}
