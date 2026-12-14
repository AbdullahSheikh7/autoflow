"use client";

import React, { useCallback, useEffect, useState } from "react";
import { toast } from "sonner";
import { getGoogleListener } from "../../../_actions/workflow-connections";
import axios from "axios";
import { Card, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const GoogleDriveFiles = () => {
  const [loading, setLoading] = useState(false);
  const [isListening, setIsListening] = useState(false);

  const reqGoogle = async () => {
    setLoading(true);
    try {
      const response = await axios.get("/api/drive-activity");
      toast.message(
        typeof response.data === "string" ? response.data : "Listening...",
      );
      setIsListening(true);
    } catch (error) {
      const message =
        axios.isAxiosError(error) && error.response?.data?.message
          ? error.response.data.message
          : "Could not start listening to Google Drive";
      toast.error(message);
      setIsListening(false);
    } finally {
      setLoading(false);
    }
  };

  const onListener = useCallback(async () => {
    try {
      const listener = await getGoogleListener();
      if (listener?.googleResourceId) {
        setIsListening(true);
      }
    } catch {
      setIsListening(false);
    }
  }, []);

  useEffect(() => {
    onListener();
  }, [onListener]);

  return (
    <div className="flex flex-col gap-3 pb-6">
      {isListening ? (
        <Card className="py-3 flex-row">
          <CardDescription>Listening...</CardDescription>
        </Card>
      ) : (
        <Button
          variant="outline"
          disabled={loading}
          onClick={reqGoogle}
        >
          {loading ? "Starting listener..." : "Create Listener"}
        </Button>
      )}
    </div>
  );
};

export default GoogleDriveFiles;
