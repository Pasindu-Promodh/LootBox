import { useEffect, useRef, useState } from "react";
import {
  Box,
  CircularProgress,
  Dialog,
  DialogContent,
  DialogTitle,
  Link,
  Typography,
} from "@mui/material";
import { supabase } from "../supabase";
import {
  GOOGLE_CLIENT_ID,
  loadGoogleIdentity,
  makeNonce,
} from "../utils/googleIdentity";

interface Props {
  open: boolean;
  onClose: () => void;
  /** The old redirect sign-in, offered if Google's button can't load. */
  onFallback: () => void;
}

export default function GoogleSignInDialog({ open, onClose, onFallback }: Props) {
  // The body mounts only while the dialog is open, so each opening starts
  // fresh with a new nonce.
  return (
    <Dialog open={open} onClose={onClose} maxWidth="xs" fullWidth>
      <SignInBody onDone={onClose} onFallback={onFallback} />
    </Dialog>
  );
}

function SignInBody({
  onDone,
  onFallback,
}: {
  onDone: () => void;
  onFallback: () => void;
}) {
  const buttonRef = useRef<HTMLDivElement>(null);
  const [status, setStatus] = useState<"loading" | "ready" | "signing" | "error">(
    "loading",
  );
  const [message, setMessage] = useState("");

  useEffect(() => {
    let cancelled = false;

    (async () => {
      try {
        const [gis, nonce] = await Promise.all([loadGoogleIdentity(), makeNonce()]);
        if (cancelled || !buttonRef.current) return;
        gis.initialize({
          client_id: GOOGLE_CLIENT_ID,
          nonce: nonce.hashed,
          ux_mode: "popup",
          auto_select: false,
          use_fedcm_for_button: true,
          callback: async ({ credential }) => {
            setStatus("signing");
            const { error } = await supabase.auth.signInWithIdToken({
              provider: "google",
              token: credential,
              nonce: nonce.raw,
            });
            if (error) {
              console.error("Google sign-in failed:", error.message);
              setMessage("Sign-in failed. Please try again.");
              setStatus("error");
              return;
            }
            onDone();
          },
        });
        buttonRef.current.innerHTML = "";
        gis.renderButton(buttonRef.current, {
          type: "standard",
          theme: "outline",
          size: "large",
          text: "continue_with",
          shape: "pill",
          width: 260,
        });
        setStatus("ready");
      } catch (err) {
        console.error((err as Error).message);
        if (!cancelled) {
          setMessage("Google sign-in couldn't load.");
          setStatus("error");
        }
      }
    })();

    return () => {
      cancelled = true;
    };
  }, [onDone]);

  return (
    <>
      <DialogTitle sx={{ textAlign: "center", fontWeight: 700 }}>
        Sign in to Pickio
      </DialogTitle>
      <DialogContent>
        <Typography variant="body2" color="text.secondary" align="center" sx={{ mb: 2 }}>
          Track your orders and save your wishlist.
        </Typography>
        <Box
          sx={{ display: "flex", justifyContent: "center", minHeight: 48, mb: 1 }}
        >
          {(status === "loading" || status === "signing") && (
            <CircularProgress size={28} />
          )}
          <Box
            ref={buttonRef}
            sx={{ display: status === "ready" || status === "error" ? "block" : "none" }}
          />
        </Box>
        {status === "error" && (
          <Typography variant="body2" color="error" align="center" sx={{ mb: 1 }}>
            {message}
          </Typography>
        )}
        <Typography variant="caption" color="text.secondary" align="center" component="p" sx={{ mb: 0.5 }}>
          By continuing you agree to our{" "}
          <Link href="/privacy" target="_blank" rel="noopener">
            privacy policy
          </Link>
          .
        </Typography>
        <Typography variant="caption" color="text.secondary" align="center" component="p">
          Trouble signing in?{" "}
          <Link component="button" type="button" onClick={onFallback}>
            Try another way
          </Link>
        </Typography>
      </DialogContent>
    </>
  );
}
