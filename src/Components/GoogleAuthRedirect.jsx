import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { supabase } from "../Utils/Supabase";

export default function GoogleAuthRedirect() {

  const navigate = useNavigate();

  useEffect(() => {

    let active = true;

    async function checkGoogleLogin() {

      const pending = sessionStorage.getItem(
        "wealthifyGoogleLogin"
      );

      if (pending !== "1") return;

      const query = new URLSearchParams(
        window.location.search
      );

      const hash = new URLSearchParams(
        window.location.hash.slice(1)
      );

      const callbackError =
        query.get("error_description") ||
        hash.get("error_description");

      try {

        const { data, error } =
          await supabase.auth.getSession();

        if (!active) return;

        sessionStorage.removeItem(
          "wealthifyGoogleLogin"
        );

        if (callbackError || error || !data.session) {

          alert(
            callbackError ||
            error?.message ||
            "Google Login failed."
          );

          navigate("/login", { replace: true });

          return;

        }

        navigate("/dashboard", {
          replace: true
        });

      } catch (err) {

        if (!active) return;

        sessionStorage.removeItem(
          "wealthifyGoogleLogin"
        );

        navigate("/login", { replace: true });

      }

    }

    checkGoogleLogin();

    return () => {
      active = false;
    };

  }, [navigate]);

  return null;

}