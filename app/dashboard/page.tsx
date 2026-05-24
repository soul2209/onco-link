'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Heart, MessageCircle, Users, BookOpen, TrendingUp } from 'lucide-react'
import Link from 'next/link'

export default function Dashboard() {
  const [user, setUser] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/auth/login')
      } else {
        setUser(user)
      }
      setIsLoading(false)
    }
    checkAuth()
  }, [router, supabase])

  if (isLoading) {
    return <DashboardLayout><div>Loading...</div></DashboardLayout>
  }

  const features = [
    {
      title: 'Daily Check-in',
      description: 'Track your mood, energy, and symptoms',
      href: '/dashboard/health',
      icon: Heart,
      color: 'bg-red-100',
      iconColor: 'text-red-600',
      accentColor: 'from-red-50 to-red-100/30'
    },
    {
      title: 'AI Support',
      description: 'Chat with our compassionate assistant',
      href: '/dashboard/chat',
      icon: MessageCircle,
      color: 'bg-blue-100',
      iconColor: 'text-blue-600',
      accentColor: 'from-blue-50 to-blue-100/30'
    },
    {
      title: 'Find Community',
      description: 'Connect with others like you',
      href: '/dashboard/community',
      icon: Users,
      color: 'bg-green-100',
      iconColor: 'text-green-600',
      accentColor: 'from-green-50 to-green-100/30'
    },
    {
      title: 'Resources',
      description: 'Access trusted medical information',
      href: '/dashboard/resources',
      icon: BookOpen,
      color: 'bg-purple-100',
      iconColor: 'text-purple-600',
      accentColor: 'from-purple-50 to-purple-100/30'
    }
  ]

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Welcome */}
        <div>
          <h1 className="text-4xl font-bold text-foreground mb-2">
            Welcome back!
          </h1>
          <p className="text-muted-foreground">
            You&apos;re not alone on this journey. We&apos;re here to support you.
          </p>
        </div>

        {/* Quick Actions */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <Link key={feature.href} href={feature.href}>
                <Card className="hover:border-primary/50 transition-all hover:shadow-md cursor-pointer h-full">
                  <CardHeader>
                    <div className={`${feature.color} w-12 h-12 rounded-lg flex items-center justify-center mb-4`}>
                      <Icon className={`${feature.iconColor} w-6 h-6`} />
                    </div>
                    <CardTitle className="text-lg">{feature.title}</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </CardContent>
                </Card>
              </Link>
            )
          })}
        </div>

        {/* Stats Overview */}
        <div className="grid md:grid-cols-3 gap-4">
          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Recent Check-ins</CardTitle>
              <Heart className="w-5 h-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">this week</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Community Matches</CardTitle>
              <Users className="w-5 h-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">awaiting connection</p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
              <CardTitle className="text-sm font-medium">Saved Resources</CardTitle>
              <BookOpen className="w-5 h-5 text-muted-foreground" />
            </CardHeader>
            <CardContent>
              <div className="text-2xl font-bold">0</div>
              <p className="text-xs text-muted-foreground">bookmarked</p>
            </CardContent>
          </Card>
        </div>

        {/* Info Section */}
        <Card className="bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <TrendingUp className="w-5 h-5" />
              Getting Started
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <p className="font-medium">Start tracking your health</p>
              <p className="text-sm text-muted-foreground">
                Daily check-ins help you understand patterns in your mood, energy, and symptoms. This data is private and only for your benefit.
              </p>
            </div>
            <Link href="/dashboard/health">
              <Button variant="outline" size="sm">
                Log your first check-in
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>
    </DashboardLayout>
  )
}
