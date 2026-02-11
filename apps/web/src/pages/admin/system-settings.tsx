import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Label } from "@/components/ui/label" // Assuming Label component exists or standard label

export function SystemSettings() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">System Settings</h1>
        <p className="text-muted-foreground">Configure global system parameters.</p>
      </div>

      <div className="grid gap-6">
        <Card>
          <CardHeader>
            <CardTitle>API Configuration</CardTitle>
            <CardDescription>Manage external API keys and endpoints.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                Korea Investment App Key
              </Label>
              <Input type="password" value="************************" readOnly />
            </div>
            <div className="space-y-2">
              <Label className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                App Secret
              </Label>
              <Input type="password" value="************************" readOnly />
            </div>
          </CardContent>
          <CardFooter>
            <Button>Save Changes</Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Notification Settings</CardTitle>
            <CardDescription>Configure global notification channels.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-2">
                {/* Checkbox placeholder */}
                <input type="checkbox" className="h-4 w-4 rounded border-gray-300" defaultChecked />
                <Label className="text-sm">Enable Telegram Bot</Label>
            </div>
            <div className="flex items-center space-x-2">
                <input type="checkbox" className="h-4 w-4 rounded border-gray-300" defaultChecked />
                <Label className="text-sm">Enable FCM Push</Label>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
