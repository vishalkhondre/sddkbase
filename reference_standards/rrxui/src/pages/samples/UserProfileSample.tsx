import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Mail, Phone, MapPin, Calendar, Shield, Clock, Edit2, Camera, Activity } from "lucide-react";

const activityLog = [
  { action: "Updated profile picture", time: "2 hours ago", type: "profile" },
  { action: "Changed notification settings", time: "1 day ago", type: "settings" },
  { action: "Logged in from new device", time: "3 days ago", type: "security" },
  { action: "Exported asset report", time: "5 days ago", type: "action" },
  { action: "Updated email address", time: "1 week ago", type: "profile" },
];

export default function UserProfileSample() {
  return (
    <div className="p-8 max-w-5xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-foreground">User Profile</h1>
      <p className="text-muted-foreground text-sm">Sample user profile page pattern with editable fields, activity log, and preferences.</p>

      {/* Profile Header */}
      <Card>
        <CardContent className="p-6">
          <div className="flex flex-col sm:flex-row items-start gap-6">
            <div className="relative">
              <Avatar className="h-24 w-24 text-2xl">
                <AvatarFallback className="bg-primary text-primary-foreground text-2xl">JD</AvatarFallback>
              </Avatar>
              <button className="absolute bottom-0 right-0 h-8 w-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center shadow-md">
                <Camera className="h-4 w-4" />
              </button>
            </div>
            <div className="flex-1 space-y-1">
              <div className="flex items-center gap-3">
                <h2 className="text-xl font-semibold text-foreground">John Doe</h2>
                <Badge className="bg-success/10 text-success border-success/20">Active</Badge>
                <Badge variant="outline">Admin</Badge>
              </div>
              <p className="text-sm text-muted-foreground">Senior Operations Engineer</p>
              <div className="flex flex-wrap gap-4 pt-2 text-sm text-muted-foreground">
                <span className="flex items-center gap-1"><Mail className="h-3.5 w-3.5" /> john.doe@regalrexnord.com</span>
                <span className="flex items-center gap-1"><Phone className="h-3.5 w-3.5" /> +1 (555) 123-4567</span>
                <span className="flex items-center gap-1"><MapPin className="h-3.5 w-3.5" /> Milwaukee, WI</span>
                <span className="flex items-center gap-1"><Calendar className="h-3.5 w-3.5" /> Joined Mar 2023</span>
              </div>
            </div>
            <Button variant="outline" size="sm"><Edit2 className="h-4 w-4 mr-1" /> Edit Profile</Button>
          </div>
        </CardContent>
      </Card>

      {/* Tabbed Content */}
      <Tabs defaultValue="details" className="space-y-4">
        <TabsList>
          <TabsTrigger value="details">Details</TabsTrigger>
          <TabsTrigger value="security">Security</TabsTrigger>
          <TabsTrigger value="notifications">Notifications</TabsTrigger>
          <TabsTrigger value="activity">Activity</TabsTrigger>
        </TabsList>

        <TabsContent value="details">
          <Card>
            <CardHeader><CardTitle className="text-base">Personal Information</CardTitle></CardHeader>
            <CardContent className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label>First Name</Label>
                <Input defaultValue="John" />
              </div>
              <div className="space-y-1.5">
                <Label>Last Name</Label>
                <Input defaultValue="Doe" />
              </div>
              <div className="space-y-1.5">
                <Label>Email</Label>
                <Input defaultValue="john.doe@regalrexnord.com" type="email" />
              </div>
              <div className="space-y-1.5">
                <Label>Phone</Label>
                <Input defaultValue="+1 (555) 123-4567" type="tel" />
              </div>
              <div className="space-y-1.5">
                <Label>Department</Label>
                <Input defaultValue="Operations" />
              </div>
              <div className="space-y-1.5">
                <Label>Location</Label>
                <Input defaultValue="Milwaukee, WI" />
              </div>
              <div className="sm:col-span-2 flex justify-end pt-2">
                <Button>Save Changes</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security">
          <Card>
            <CardHeader><CardTitle className="text-base">Security Settings</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Two-Factor Authentication</p>
                  <p className="text-xs text-muted-foreground">Add an extra layer of security</p>
                </div>
                <Switch defaultChecked />
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Password</p>
                  <p className="text-xs text-muted-foreground">Last changed 30 days ago</p>
                </div>
                <Button variant="outline" size="sm">Change Password</Button>
              </div>
              <Separator />
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium text-foreground">Active Sessions</p>
                  <p className="text-xs text-muted-foreground">2 active sessions</p>
                </div>
                <Button variant="outline" size="sm">Manage Sessions</Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications">
          <Card>
            <CardHeader><CardTitle className="text-base">Notification Preferences</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {["Email notifications", "Push notifications", "Asset alerts", "Weekly digest", "Maintenance reminders"].map((label) => (
                <div key={label} className="flex items-center justify-between">
                  <p className="text-sm text-foreground">{label}</p>
                  <Switch defaultChecked={label !== "Weekly digest"} />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="activity">
          <Card>
            <CardHeader><CardTitle className="text-base">Recent Activity</CardTitle></CardHeader>
            <CardContent>
              <div className="space-y-4">
                {activityLog.map((item, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="mt-0.5 h-8 w-8 rounded-full bg-muted flex items-center justify-center shrink-0">
                      {item.type === "security" ? <Shield className="h-4 w-4 text-destructive" /> :
                       item.type === "action" ? <Activity className="h-4 w-4 text-secondary" /> :
                       <Clock className="h-4 w-4 text-muted-foreground" />}
                    </div>
                    <div>
                      <p className="text-sm text-foreground">{item.action}</p>
                      <p className="text-xs text-muted-foreground">{item.time}</p>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
