import {
  SidebarTrigger,
} from '@/components/ui/sidebar';
import { Button } from '../ui/button';
import { Github } from 'lucide-react';

type HeaderProps = {
  title: string;
}

export function Header({ title }: HeaderProps) {
  return (
    <header className="sticky top-0 z-10 flex h-16 items-center gap-4 border-b bg-background/80 px-4 backdrop-blur-sm md:px-6">
      <SidebarTrigger className="md:hidden" />
      <h1 className="text-xl font-headline font-semibold">{title}</h1>
      <div className="ml-auto flex items-center gap-2">
        <Button variant="outline" size="icon" asChild>
          <a href="https://github.com/firebase/studio-examples" target="_blank" rel="noopener noreferrer">
            <Github className="h-4 w-4" />
            <span className="sr-only">GitHub</span>
          </a>
        </Button>
      </div>
    </header>
  )
}
