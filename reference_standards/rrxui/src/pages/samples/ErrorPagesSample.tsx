import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { ShieldAlert, Lock, ServerCrash, FileQuestion, Home, ArrowLeft, RefreshCw } from "lucide-react";

function ErrorDisplay({ code, title, description, icon: Icon, color, actions }: {
  code: string; title: string; description: string; icon: React.ElementType; color: string;
  actions: { label: string; icon: React.ElementType; variant?: "default" | "outline" }[];
}) {
  return (
    <div className="flex flex-col items-center justify-center py-16 px-4 text-center">
      <div className={`h-20 w-20 rounded-2xl ${color} flex items-center justify-center mb-6`}>
        <Icon className="h-10 w-10" />
      </div>
      <h2 className="text-6xl font-bold text-foreground mb-2">{code}</h2>
      <h3 className="text-xl font-semibold text-foreground mb-2">{title}</h3>
      <p className="text-sm text-muted-foreground max-w-md mb-6">{description}</p>
      <div className="flex gap-3">
        {actions.map((a) => (
          <Button key={a.label} variant={a.variant || "default"} size="sm">
            <a.icon className="h-4 w-4 mr-1" /> {a.label}
          </Button>
        ))}
      </div>
    </div>
  );
}

export default function ErrorPagesSample() {
  return (
    <div className="p-8 max-w-4xl mx-auto space-y-6">
      <h1 className="text-2xl font-bold text-foreground">Error Pages</h1>
      <p className="text-muted-foreground text-sm">Standardized error page patterns for 401, 403, 404, and 500 status codes.</p>

      <Tabs defaultValue="401">
        <TabsList>
          <TabsTrigger value="401">401 Unauthorized</TabsTrigger>
          <TabsTrigger value="403">403 Forbidden</TabsTrigger>
          <TabsTrigger value="404">404 Not Found</TabsTrigger>
          <TabsTrigger value="500">500 Server Error</TabsTrigger>
        </TabsList>

        <TabsContent value="401">
          <Card>
            <CardContent className="p-0">
              <ErrorDisplay
                code="401"
                title="Authentication Required"
                description="You need to sign in to access this resource. Please log in with your credentials and try again."
                icon={Lock}
                color="bg-yellow-500/10 text-yellow-600"
                actions={[
                  { label: "Sign In", icon: Lock },
                  { label: "Go Home", icon: Home, variant: "outline" },
                ]}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="403">
          <Card>
            <CardContent className="p-0">
              <ErrorDisplay
                code="403"
                title="Access Forbidden"
                description="You don't have permission to view this page. Contact your administrator if you believe this is an error."
                icon={ShieldAlert}
                color="bg-destructive/10 text-destructive"
                actions={[
                  { label: "Request Access", icon: ShieldAlert },
                  { label: "Go Back", icon: ArrowLeft, variant: "outline" },
                ]}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="404">
          <Card>
            <CardContent className="p-0">
              <ErrorDisplay
                code="404"
                title="Page Not Found"
                description="The page you're looking for doesn't exist or has been moved. Check the URL or navigate back to the homepage."
                icon={FileQuestion}
                color="bg-muted text-muted-foreground"
                actions={[
                  { label: "Go Home", icon: Home },
                  { label: "Go Back", icon: ArrowLeft, variant: "outline" },
                ]}
              />
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="500">
          <Card>
            <CardContent className="p-0">
              <ErrorDisplay
                code="500"
                title="Internal Server Error"
                description="Something went wrong on our end. Our team has been notified. Please try again in a few moments."
                icon={ServerCrash}
                color="bg-destructive/10 text-destructive"
                actions={[
                  { label: "Try Again", icon: RefreshCw },
                  { label: "Go Home", icon: Home, variant: "outline" },
                ]}
              />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      {/* Guidelines */}
      <Card>
        <CardContent className="p-6 space-y-3">
          <h3 className="text-sm font-semibold text-foreground">Error Page Guidelines</h3>
          <div className="grid sm:grid-cols-2 gap-4 text-sm">
            <div className="space-y-2">
              <h4 className="font-medium text-foreground">✅ Do</h4>
              <ul className="space-y-1 text-muted-foreground list-disc pl-4">
                <li>Use clear, human-friendly language</li>
                <li>Provide actionable next steps</li>
                <li>Include navigation back to safety</li>
                <li>Log errors server-side for debugging</li>
              </ul>
            </div>
            <div className="space-y-2">
              <h4 className="font-medium text-foreground">❌ Don't</h4>
              <ul className="space-y-1 text-muted-foreground list-disc pl-4">
                <li>Expose stack traces or technical details</li>
                <li>Blame the user for the error</li>
                <li>Leave users with no way to navigate</li>
                <li>Use jargon like "Exception" or "null"</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
