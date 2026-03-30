import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle, AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import {
  Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger,
} from "@/components/ui/dialog";
import { Trash2, AlertTriangle, UserX, Archive, Send, CheckCircle2 } from "lucide-react";
import { toast } from "sonner";

export default function ConfirmationFlowsSample() {
  const [confirmText, setConfirmText] = useState("");

  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Confirmation & Destructive Flows</h1>
      <p className="text-muted-foreground text-sm">Patterns for confirmation dialogs, destructive actions, and multi-step flows.</p>

      <div className="grid sm:grid-cols-2 gap-4">
        {/* Simple Confirmation */}
        <Card>
          <CardHeader><CardTitle className="text-sm">Simple Confirmation</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <p className="text-xs text-muted-foreground">For reversible or low-risk actions.</p>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="outline" size="sm"><Archive className="h-4 w-4 mr-1" /> Archive Item</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <AlertDialogTitle>Archive this item?</AlertDialogTitle>
                  <AlertDialogDescription>This item will be moved to the archive. You can restore it later from the archive section.</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => toast.success("Item archived successfully")}>Archive</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>

        {/* Destructive Delete */}
        <Card>
          <CardHeader><CardTitle className="text-sm">Destructive Delete</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <p className="text-xs text-muted-foreground">For irreversible actions with a warning.</p>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button variant="destructive" size="sm"><Trash2 className="h-4 w-4 mr-1" /> Delete Record</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <div className="flex items-center gap-2">
                    <div className="h-10 w-10 rounded-full bg-destructive/10 flex items-center justify-center">
                      <AlertTriangle className="h-5 w-5 text-destructive" />
                    </div>
                    <AlertDialogTitle>Permanently delete this record?</AlertDialogTitle>
                  </div>
                  <AlertDialogDescription>This action cannot be undone. All associated data, history, and attachments will be permanently removed.</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90" onClick={() => toast.error("Record deleted")}>
                    Delete Permanently
                  </AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>

        {/* Type-to-Confirm */}
        <Card>
          <CardHeader><CardTitle className="text-sm">Type-to-Confirm</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <p className="text-xs text-muted-foreground">For critical actions requiring explicit confirmation.</p>
            <Dialog>
              <DialogTrigger asChild>
                <Button variant="destructive" size="sm"><UserX className="h-4 w-4 mr-1" /> Remove User</Button>
              </DialogTrigger>
              <DialogContent>
                <DialogHeader>
                  <DialogTitle>Remove user from organization</DialogTitle>
                  <DialogDescription>This will revoke all access. Type <strong className="text-foreground">REMOVE</strong> to confirm.</DialogDescription>
                </DialogHeader>
                <div className="space-y-2">
                  <Label>Confirmation</Label>
                  <Input placeholder='Type "REMOVE" to confirm' value={confirmText} onChange={(e) => setConfirmText(e.target.value)} />
                </div>
                <DialogFooter>
                  <Button variant="destructive" disabled={confirmText !== "REMOVE"} onClick={() => { toast.error("User removed"); setConfirmText(""); }}>
                    Remove User
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </CardContent>
        </Card>

        {/* Non-destructive Confirmation */}
        <Card>
          <CardHeader><CardTitle className="text-sm">Send / Submit Confirmation</CardTitle></CardHeader>
          <CardContent className="space-y-3">
            <p className="text-xs text-muted-foreground">For important but non-destructive actions.</p>
            <AlertDialog>
              <AlertDialogTrigger asChild>
                <Button size="sm"><Send className="h-4 w-4 mr-1" /> Send Report</Button>
              </AlertDialogTrigger>
              <AlertDialogContent>
                <AlertDialogHeader>
                  <div className="flex items-center gap-2">
                    <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                      <Send className="h-5 w-5 text-primary" />
                    </div>
                    <AlertDialogTitle>Send this report?</AlertDialogTitle>
                  </div>
                  <AlertDialogDescription>The report will be sent to 12 recipients. They will receive an email notification immediately.</AlertDialogDescription>
                </AlertDialogHeader>
                <AlertDialogFooter>
                  <AlertDialogCancel>Cancel</AlertDialogCancel>
                  <AlertDialogAction onClick={() => toast.success("Report sent to 12 recipients")}>Send Report</AlertDialogAction>
                </AlertDialogFooter>
              </AlertDialogContent>
            </AlertDialog>
          </CardContent>
        </Card>
      </div>

      {/* Guidelines */}
      <Card>
        <CardContent className="p-6 space-y-3">
          <h3 className="text-sm font-semibold text-foreground">Confirmation Flow Guidelines</h3>
          <div className="grid sm:grid-cols-3 gap-4 text-xs">
            <div className="space-y-2">
              <h4 className="font-medium text-foreground">🟢 Low Risk</h4>
              <p className="text-muted-foreground">Reversible actions (archive, hide, mute). Use a simple confirm dialog with neutral language.</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-foreground">🟡 Medium Risk</h4>
              <p className="text-muted-foreground">Impactful actions (send, publish, bulk edit). Show consequences clearly with a primary action button.</p>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-foreground">🔴 High Risk</h4>
              <p className="text-muted-foreground">Irreversible actions (delete, remove user). Require type-to-confirm with destructive button styling.</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
