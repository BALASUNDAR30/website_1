import { Button, Container } from "@/components/ui";

export default function NotFound() {
  return (
    <Container className="py-28 text-center">
      <p className="eyebrow mb-3">404</p>
      <h1 className="text-4xl">Page not found</h1>
      <p className="mx-auto mt-4 max-w-md text-muted">The page you are looking for does not exist or has moved.</p>
      <div className="mt-8 flex justify-center gap-3"><Button href="/">Back to home</Button><Button href="/contact" variant="secondary">Contact me</Button></div>
    </Container>
  );
}
