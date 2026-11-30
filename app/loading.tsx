import { Container } from "@/components/ui/Container";

export default function Loading() {
  return <section className="page-intro" aria-label="Loading page"><Container><div className="loading-line loading-short" /><div className="loading-line loading-title" /><div className="loading-line loading-copy" /></Container></section>;
}
