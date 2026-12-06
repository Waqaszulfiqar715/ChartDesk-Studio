import { ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { WorkspaceMock } from "./WorkspaceMock";

const trustItems = ["Local-first storage", "No login wall", "Paddle-secured checkout"];

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-14 sm:pt-24 sm:pb-20">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-[1.05fr_1fr]">
          <div className="animate-fade-up">
            <Badge>
              <span className="h-1.5 w-1.5 rounded-full bg-signal" aria-hidden />
              Informational &amp; educational software
            </Badge>

            <h1 className="mt-6 text-display-sm font-semibold sm:text-display">
              Organize your charting research.
              <span className="block bg-gradient-to-r from-signal via-signal-bright to-ember bg-clip-text text-transparent">
                Rebuild any analysis in seconds.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-mist-300 sm:text-lg">
              ChartDesk Studio is a charting and backtesting data workspace that
              keeps your chart layouts, datasets, and analysis notes in one
              organized place — so your workflow stays consistent and repeatable.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Button to="/pricing" size="lg">
                Get started
                <ArrowRight className="h-4 w-4" aria-hidden />
              </Button>
              <Button to="/pricing" variant="secondary" size="lg">
                View pricing
              </Button>
            </div>

            <p className="mt-4 text-sm text-mist-400">
              Have a question first?{" "}
              <Link to="/contact" className="text-signal underline-offset-4 hover:underline">
                Contact support
              </Link>
              .
            </p>

            <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 font-mono text-[0.7rem] uppercase tracking-[0.16em] text-mist-400">
              {trustItems.map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-ember" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-fade-up [animation-delay:150ms]">
            <WorkspaceMock />
          </div>
        </div>
      </Container>
    </section>
  );
}
