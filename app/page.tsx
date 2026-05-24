'use client'

import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { Heart, MessageCircle, Users, BookOpen, TrendingUp, Shield } from 'lucide-react'

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      {/* Navigation */}
      <nav className="border-b border-border/40">
        <div className="container mx-auto px-6 py-4 flex justify-between items-center">
          <div className="text-2xl font-bold text-primary">OncoLink</div>
          <div className="flex gap-4">
            <Link href="/auth/login">
              <Button variant="ghost">Sign In</Button>
            </Link>
            <Link href="/auth/sign-up">
              <Button>Get Started</Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="container mx-auto px-6 py-20">
        <div className="max-w-2xl">
          <h1 className="text-5xl font-bold text-foreground mb-6 text-balance">
            Your support system, whenever you need it
          </h1>
          <p className="text-xl text-muted-foreground mb-8 text-balance">
            Connect with your cancer community, track your health journey, get AI-powered support, and access trusted resources all in one place.
          </p>
          <div className="flex gap-4">
            <Link href="/auth/sign-up">
              <Button size="lg" className="font-semibold">
                Start Your Journey
              </Button>
            </Link>
            <Button size="lg" variant="outline">
              Learn More
            </Button>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="bg-muted/30 py-20">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-12 text-foreground">
            Everything you need on your journey
          </h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Heart,
                title: 'Health Tracking',
                description: 'Monitor your daily mood, energy levels, and symptoms with detailed insights and trends.'
              },
              {
                icon: MessageCircle,
                title: 'AI Support Chat',
                description: 'Talk to our compassionate AI assistant anytime for support, advice, and answers to your questions.'
              },
              {
                icon: Users,
                title: 'Find Your Community',
                description: 'Connect with others on similar journeys through our intelligent matching system.'
              },
              {
                icon: BookOpen,
                title: 'Resource Library',
                description: 'Access curated, evidence-based resources about treatment options and coping strategies.'
              },
              {
                icon: TrendingUp,
                title: 'Progress Analytics',
                description: 'Visualize your health metrics over time to see your progress and improvement.'
              },
              {
                icon: Shield,
                title: 'Private & Safe',
                description: 'Your health data is encrypted and private. You control who sees your information.'
              }
            ].map((feature, i) => {
              const Icon = feature.icon
              return (
                <Card key={i} className="border-border/50 hover:border-primary/30 transition-colors">
                  <CardHeader>
                    <div className="mb-4 p-3 rounded-lg bg-primary/10 w-fit">
                      <Icon className="w-6 h-6 text-primary" />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              )
            })}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="container mx-auto px-6 py-20">
        <div className="bg-gradient-to-r from-primary/10 to-accent/10 rounded-lg border border-primary/20 p-12 text-center">
          <h2 className="text-3xl font-bold mb-4 text-foreground">
            Ready to connect and heal?
          </h2>
          <p className="text-lg text-muted-foreground mb-8 max-w-xl mx-auto">
            Join thousands of cancer patients and survivors who are finding support and strength in their community.
          </p>
          <Link href="/auth/sign-up">
            <Button size="lg" className="font-semibold">
              Create Your Account Today
            </Button>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/40 py-8">
        <div className="container mx-auto px-6 text-center text-muted-foreground">
          <p>OncoLink - Supporting you on your cancer journey</p>
        </div>
      </footer>
    </div>
  )
}
