import { Link, isRouteErrorResponse, useRevalidator, useRouteError } from "react-router";
import { AlertTriangle, Home, RefreshCw, RotateCcw } from "lucide-react";
import { useLanguage } from "@/shared/contexts/languageContext";
import { ROUTES } from "@/app/routes/routePaths";

function isLikelyChunkError(error) {
  const message =
    typeof error === "string"
      ? error
      : error instanceof Error
        ? error.message
        : "";
  return /dynamically imported module|chunk|loading css|import\(/i.test(message);
}

export default function RouteErrorBoundary() {
  const error = useRouteError();
  const revalidator = useRevalidator();
  const { locale } = useLanguage();

  const copy = locale.pages.routeError;
  const common = locale.common;
  const routeResponse = isRouteErrorResponse(error);
  const chunkFailure = !routeResponse && isLikelyChunkError(error);

  return (
    <section
      className="studio-body route-feedback-section"
      aria-labelledby="route-error-heading"
    >
      <div className="route-feedback-card">
        <p className="route-feedback-kicker tabular-nums-mono">
          <AlertTriangle size={14} aria-hidden="true" />
          <span>{copy.kicker}</span>
        </p>

        <h1 id="route-error-heading" className="route-feedback-title">
          {copy.title}
        </h1>

        <p className="route-feedback-body">{copy.description}</p>
        {chunkFailure && (
          <p className="route-feedback-hint">{copy.chunkHint}</p>
        )}

        <div className="route-feedback-actions">
          <button
            type="button"
            className="btn-primary min-h-[44px]"
            onClick={() => revalidator.revalidate()}
            disabled={revalidator.state === "loading"}
          >
            <RotateCcw size={16} aria-hidden="true" />
            <span>{common.retry}</span>
          </button>

          <button
            type="button"
            className="btn-secondary min-h-[44px]"
            onClick={() => window.location.reload()}
          >
            <RefreshCw size={16} aria-hidden="true" />
            <span>{common.reloadApp}</span>
          </button>

          <Link to={ROUTES.home} className="btn-secondary min-h-[44px]">
            <Home size={16} aria-hidden="true" />
            <span>{common.returnHome}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
