import React, { useState } from 'react';
import { ViewState } from '../types';
import { Button } from '../components/ui/Button';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { Textarea } from '../components/ui/Textarea';
import { Badge } from '../components/ui/Badge';
import { Modal } from '../components/ui/Modal';
import { Container, Grid } from '../components/ui/Layout';
import { Search, Mail, AlertCircle, CheckCircle2 } from 'lucide-react';
import { cn } from '../lib/utils';

interface DesignSystemProps {
  onChangeView: (view: ViewState) => void;
  language: 'en' | 'ar';
}

export function DesignSystem({ onChangeView, language }: DesignSystemProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <div className="space-y-16 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      <div>
        <h1 className="text-4xl font-bold text-gray-900 dark:text-gray-100 tracking-tight">Design System</h1>
        <p className="text-lg text-gray-500 dark:text-gray-400 mt-2 max-w-2xl">
          A comprehensive guide to the UI components, typography, spacing, and interaction states used across the application.
        </p>
      </div>

      {/* 1. Typography Scale */}
      <section className="space-y-6">
        <div className="border-b border-gray-200 dark:border-gray-800 pb-4">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Typography Scale</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Font family: Inter (sans-serif)</p>
        </div>
        <Card className="border-none shadow-sm">
          <CardContent className="p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-baseline">
              <div className="text-sm text-gray-400 font-mono">text-4xl / bold</div>
              <div className="md:col-span-3 text-4xl font-bold text-gray-900 dark:text-gray-100 tracking-tight">Display Heading</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-baseline">
              <div className="text-sm text-gray-400 font-mono">text-3xl / bold</div>
              <div className="md:col-span-3 text-3xl font-bold text-gray-900 dark:text-gray-100 tracking-tight">Page Heading</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-baseline">
              <div className="text-sm text-gray-400 font-mono">text-2xl / semibold</div>
              <div className="md:col-span-3 text-2xl font-semibold text-gray-900 dark:text-gray-100 tracking-tight">Section Heading</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-baseline">
              <div className="text-sm text-gray-400 font-mono">text-lg / medium</div>
              <div className="md:col-span-3 text-lg font-medium text-gray-900 dark:text-gray-100">Card Title / Subheading</div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-baseline">
              <div className="text-sm text-gray-400 font-mono">text-base / normal</div>
              <div className="md:col-span-3 text-base text-gray-700 dark:text-gray-300 leading-relaxed">
                Body text. The quick brown fox jumps over the lazy dog. This is the standard text size for paragraphs and general content.
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-baseline">
              <div className="text-sm text-gray-400 font-mono">text-sm / normal</div>
              <div className="md:col-span-3 text-sm text-gray-600 dark:text-gray-400">
                Small text. Used for secondary information, metadata, and helper text.
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-baseline">
              <div className="text-sm text-gray-400 font-mono">text-xs / uppercase</div>
              <div className="md:col-span-3 text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-500">
                Micro Label
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 2. Spacing System */}
      <section className="space-y-6">
        <div className="border-b border-gray-200 dark:border-gray-800 pb-4">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Spacing System</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Based on an 8px grid (Tailwind defaults).</p>
        </div>
        <Card className="border-none shadow-sm">
          <CardContent className="p-8">
            <div className="space-y-4">
              {[
                { name: 'space-1', value: '4px', class: 'w-1' },
                { name: 'space-2', value: '8px', class: 'w-2' },
                { name: 'space-3', value: '12px', class: 'w-3' },
                { name: 'space-4', value: '16px', class: 'w-4' },
                { name: 'space-6', value: '24px', class: 'w-6' },
                { name: 'space-8', value: '32px', class: 'w-8' },
                { name: 'space-12', value: '48px', class: 'w-12' },
                { name: 'space-16', value: '64px', class: 'w-16' },
              ].map((space) => (
                <div key={space.name} className="flex items-center gap-4">
                  <div className="w-24 text-sm font-mono text-gray-500">{space.name}</div>
                  <div className="w-16 text-sm text-gray-400">{space.value}</div>
                  <div className={`h-4 bg-indigo-200 dark:bg-indigo-900/50 rounded-sm ${space.class}`}></div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 3. Buttons */}
      <section className="space-y-6">
        <div className="border-b border-gray-200 dark:border-gray-800 pb-4">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Buttons</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Interactive elements with hover, active, disabled, and loading states.</p>
        </div>
        <Card className="border-none shadow-sm">
          <CardContent className="p-8 space-y-8">
            <div className="space-y-4">
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Variants</h3>
              <div className="flex flex-wrap gap-4">
                <Button variant="default">Primary</Button>
                <Button variant="secondary">Secondary</Button>
                <Button variant="outline">Outline</Button>
                <Button variant="ghost">Ghost</Button>
                <Button variant="danger">Danger</Button>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">Sizes</h3>
              <div className="flex flex-wrap items-center gap-4">
                <Button size="sm">Small</Button>
                <Button size="default">Default</Button>
                <Button size="lg">Large Button</Button>
                <Button size="icon"><Search className="w-4 h-4" /></Button>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider">States</h3>
              <div className="flex flex-wrap gap-4">
                <Button variant="default">Normal (Hover/Active)</Button>
                <Button variant="default" disabled>Disabled</Button>
                <Button variant="default" isLoading>Loading</Button>
                <Button variant="outline" disabled>Outline Disabled</Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 4. Inputs */}
      <section className="space-y-6">
        <div className="border-b border-gray-200 dark:border-gray-800 pb-4">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Inputs & Forms</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Form controls with focus, error, and disabled states.</p>
        </div>
        <Card className="border-none shadow-sm">
          <CardContent className="p-8 space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="space-y-6">
                <Input label="Standard Input" placeholder="Enter text here..." />
                <Input label="Input with Icon (Simulated)" placeholder="Search..." className={cn(language === 'ar' ? "pr-10" : "pl-10")} />
                <Input label="Disabled Input" placeholder="Cannot edit this" disabled />
                <Input label="Error State" placeholder="Invalid input" error="This field is required." defaultValue="Wrong value" />
              </div>
              <div className="space-y-6">
                <Textarea label="Standard Textarea" placeholder="Enter multi-line text here..." rows={4} />
                <Textarea label="Disabled Textarea" placeholder="Cannot edit this" rows={2} disabled />
                <Textarea label="Error Textarea" placeholder="Invalid input" error="Description is too short." rows={2} defaultValue="Short" />
              </div>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 5. Tags / Badges */}
      <section className="space-y-6">
        <div className="border-b border-gray-200 dark:border-gray-800 pb-4">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Tags & Badges</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Used for status, categorization, and highlighting.</p>
        </div>
        <Card className="border-none shadow-sm">
          <CardContent className="p-8">
            <div className="flex flex-wrap gap-4">
              <Badge variant="default">Default</Badge>
              <Badge variant="secondary">Secondary</Badge>
              <Badge variant="outline">Outline</Badge>
              <Badge variant="success" className="gap-1"><CheckCircle2 className="w-3 h-3" /> Success</Badge>
              <Badge variant="danger" className="gap-1"><AlertCircle className="w-3 h-3" /> Danger</Badge>
            </div>
          </CardContent>
        </Card>
      </section>

      {/* 6. Cards */}
      <section className="space-y-6">
        <div className="border-b border-gray-200 dark:border-gray-800 pb-4">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Cards</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Containers for grouping related content.</p>
        </div>
        <Grid cols={2} gap="lg">
          <Card className="border-none shadow-sm">
            <CardHeader>
              <CardTitle>Standard Card</CardTitle>
              <CardDescription>This is a standard card with a header, content, and footer.</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Card content goes here. It has consistent padding and spacing.
              </p>
            </CardContent>
            <CardFooter className="justify-end gap-2">
              <Button variant="ghost">Cancel</Button>
              <Button>Save</Button>
            </CardFooter>
          </Card>

          <Card className="border-none shadow-sm hover:shadow-md transition-shadow cursor-pointer group">
            <CardContent className="p-6">
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-full bg-indigo-100 dark:bg-indigo-900/30 flex items-center justify-center text-indigo-600 dark:text-indigo-400">
                  <Mail className="w-6 h-6" />
                </div>
                <div className="text-left rtl:text-right">
                  <h3 className="font-bold text-lg text-gray-900 dark:text-gray-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors">Interactive Card</h3>
                  <p className="text-sm text-gray-500 dark:text-gray-400">Hover me to see the shadow and color transition.</p>
                </div>
              </div>
              <p className="text-sm text-gray-600 dark:text-gray-400">
                Useful for lists, grids, or selectable items.
              </p>
            </CardContent>
          </Card>
        </Grid>
      </section>

      {/* 7. Modals */}
      <section className="space-y-6">
        <div className="border-b border-gray-200 dark:border-gray-800 pb-4">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Modals</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Overlays for focused tasks or important confirmations.</p>
        </div>
        <Card className="border-none shadow-sm">
          <CardContent className="p-8 flex items-center justify-center">
            <Button onClick={() => setIsModalOpen(true)}>Open Example Modal</Button>
          </CardContent>
        </Card>

        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title="Confirm Action"
          description="Are you sure you want to proceed with this action? This cannot be undone."
          footer={
            <>
              <Button variant="ghost" onClick={() => setIsModalOpen(false)}>Cancel</Button>
              <Button variant="danger" onClick={() => setIsModalOpen(false)}>Confirm Delete</Button>
            </>
          }
        >
          <div className="py-4">
            <p className="text-sm text-gray-600 dark:text-gray-400">
              This is the modal content area. You can place forms, text, or any other components here.
            </p>
          </div>
        </Modal>
      </section>

      {/* 8. Layout Grid */}
      <section className="space-y-6">
        <div className="border-b border-gray-200 dark:border-gray-800 pb-4">
          <h2 className="text-2xl font-semibold text-gray-900 dark:text-gray-100">Layout Grid</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Responsive grid system for structuring content.</p>
        </div>
        <div className="space-y-8">
          <div>
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">3 Columns (md: 3)</h3>
            <Grid cols={3} gap="md">
              <div className="bg-indigo-100 dark:bg-indigo-900/30 h-24 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-medium">Col 1</div>
              <div className="bg-indigo-100 dark:bg-indigo-900/30 h-24 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-medium">Col 2</div>
              <div className="bg-indigo-100 dark:bg-indigo-900/30 h-24 rounded-xl flex items-center justify-center text-indigo-600 dark:text-indigo-400 font-medium">Col 3</div>
            </Grid>
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">4 Columns (lg: 4, md: 2)</h3>
            <Grid cols={4} gap="sm">
              <div className="bg-emerald-100 dark:bg-emerald-900/30 h-16 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-medium">Col 1</div>
              <div className="bg-emerald-100 dark:bg-emerald-900/30 h-16 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-medium">Col 2</div>
              <div className="bg-emerald-100 dark:bg-emerald-900/30 h-16 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-medium">Col 3</div>
              <div className="bg-emerald-100 dark:bg-emerald-900/30 h-16 rounded-xl flex items-center justify-center text-emerald-600 dark:text-emerald-400 font-medium">Col 4</div>
            </Grid>
          </div>
        </div>
      </section>
    </div>
  );
}
