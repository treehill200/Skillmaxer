"use client";

import * as React from "react";
import {
  Bell,
  Download,
  Moon,
  RotateCcw,
  ShieldCheck,
  Sun,
  Upload,
} from "lucide-react";
import { toast } from "sonner";

import { useSkillMaxer } from "@/hooks/use-skillmaxer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { ConfirmationDialog } from "@/components/shared/confirmation-dialog";

export default function SettingsPage() {
  const { state, setTheme, resetProgress, exportJson, importJson } = useSkillMaxer();
  const [resetOpen, setResetOpen] = React.useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  const handleExport = () => {
    const json = exportJson();
    const blob = new Blob([json], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `skillmaxer-progress-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Progress exported", {
      description: "Your JSON backup has been downloaded.",
    });
  };

  const handleImportFile = async (file: File) => {
    const text = await file.text();
    const ok = importJson(text);
    if (!ok) {
      toast.error("Import failed", {
        description: "That file doesn't look like a valid SkillMaxer backup.",
      });
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <header>
        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">Settings</h1>
        <p className="mt-1 text-muted-foreground">
          Appearance, data, and preferences.
        </p>
      </header>

      {/* Appearance */}
      <Card>
        <CardHeader>
          <CardTitle>Appearance</CardTitle>
          <CardDescription>SkillMaxer is designed dark-first, but light mode is available.</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="flex gap-3">
            <button
              type="button"
              onClick={() => setTheme("dark")}
              aria-pressed={state.theme === "dark"}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-4 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                state.theme === "dark"
                  ? "border-primary/60 bg-primary/10"
                  : "border-border hover:bg-secondary/50"
              }`}
            >
              <Moon className="size-4" />
              Dark
            </button>
            <button
              type="button"
              onClick={() => setTheme("light")}
              aria-pressed={state.theme === "light"}
              className={`flex flex-1 items-center justify-center gap-2 rounded-xl border px-4 py-4 text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${
                state.theme === "light"
                  ? "border-primary/60 bg-primary/10"
                  : "border-border hover:bg-secondary/50"
              }`}
            >
              <Sun className="size-4" />
              Light
            </button>
          </div>
        </CardContent>
      </Card>

      {/* Notifications (placeholders) */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Bell className="size-4.5 text-primary" />
            Notifications
          </CardTitle>
          <CardDescription>
            Reminders are coming in a future version. Your preferences are saved now.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="notif-daily" className="font-normal">
              Daily challenge reminder
            </Label>
            <Switch id="notif-daily" defaultChecked disabled aria-describedby="notif-note" />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="notif-streak" className="font-normal">
              Streak protection alerts
            </Label>
            <Switch id="notif-streak" defaultChecked disabled />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="notif-weekly" className="font-normal">
              Weekly progress summary
            </Label>
            <Switch id="notif-weekly" disabled />
          </div>
          <p id="notif-note" className="text-xs text-muted-foreground">
            Notification delivery isn’t available yet in this version.
          </p>
        </CardContent>
      </Card>

      {/* Data */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <ShieldCheck className="size-4.5 text-success" />
            Data &amp; privacy
          </CardTitle>
          <CardDescription>
            All of your progress lives in this browser’s local storage. Nothing is
            sent to any server — export a backup if you switch devices.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="outline" onClick={handleExport} className="flex-1">
              <Download className="size-4" />
              Export progress as JSON
            </Button>
            <Button
              variant="outline"
              onClick={() => fileInputRef.current?.click()}
              className="flex-1"
            >
              <Upload className="size-4" />
              Import progress from JSON
            </Button>
            <input
              ref={fileInputRef}
              type="file"
              accept="application/json,.json"
              className="hidden"
              aria-label="Import progress file"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) void handleImportFile(file);
                e.target.value = "";
              }}
            />
          </div>

          <Separator />

          <div className="rounded-xl border border-destructive/30 bg-destructive/5 p-4">
            <h3 className="font-semibold text-destructive">Danger zone</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Resetting erases your profile, all skill progress, achievements, and
              activity from this device. This cannot be undone.
            </p>
            <Button
              variant="destructive"
              className="mt-3"
              onClick={() => setResetOpen(true)}
            >
              <RotateCcw className="size-4" />
              Reset all progress
            </Button>
          </div>
        </CardContent>
      </Card>

      <ConfirmationDialog
        open={resetOpen}
        onOpenChange={setResetOpen}
        title="Reset all progress?"
        description="This permanently erases your profile, skill levels, XP, achievements, streak, and activity from this device. Consider exporting a backup first."
        confirmLabel="Yes, reset everything"
        destructive
        onConfirm={resetProgress}
      />
    </div>
  );
}
