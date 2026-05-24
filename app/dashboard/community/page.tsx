'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Users, ArrowLeft, Heart, X } from 'lucide-react'
import Link from 'next/link'

// Mock community profiles for demo
const mockProfiles = [
  {
    id: '1',
    fullName: 'Sarah Johnson',
    cancerType: 'Breast Cancer',
    stage: 'Stage 2',
    treatment: 'Chemotherapy',
    yearsSince: 1,
    bio: 'Enjoying life after treatment. Love hiking and reading.',
    interests: ['Support Groups', 'Fitness', 'Mental Health']
  },
  {
    id: '2',
    fullName: 'Michael Chen',
    cancerType: 'Lymphoma',
    stage: 'Stage 3',
    treatment: 'Immunotherapy',
    yearsSince: 0,
    bio: 'Currently in treatment. Looking for support and encouragement.',
    interests: ['Support', 'Journaling', 'Meditation']
  },
  {
    id: '3',
    fullName: 'Emma Rodriguez',
    cancerType: 'Breast Cancer',
    stage: 'Stage 1',
    treatment: 'Surgery + Radiation',
    yearsSince: 2,
    bio: 'Cancer survivor. Passionate about helping others on their journey.',
    interests: ['Mentoring', 'Wellness', 'Community']
  },
  {
    id: '4',
    fullName: 'James Wilson',
    cancerType: 'Prostate Cancer',
    stage: 'Stage 2',
    treatment: 'Hormonal Therapy',
    yearsSince: 1,
    bio: 'Active member of support community. Love golf and travel.',
    interests: ['Sports', 'Networking', 'Travel']
  }
]

export default function Community() {
  const [user, setUser] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [currentProfileIndex, setCurrentProfileIndex] = useState(0)
  const [matches, setMatches] = useState<any[]>([])
  const [userProfile, setUserProfile] = useState<any>(null)
  
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/auth/login')
      } else {
        setUser(user)
        await loadUserProfile(user.id)
        await loadMatches(user.id)
      }
      setIsLoading(false)
    }
    checkAuth()
  }, [router, supabase])

  const loadUserProfile = async (userId: string) => {
    const { data } = await supabase
      .from('profiles')
      .select('*')
      .eq('id', userId)
      .single()
    
    if (data) {
      setUserProfile(data)
    }
  }

  const loadMatches = async (userId: string) => {
    const { data } = await supabase
      .from('community_matches')
      .select('*')
      .eq('user_id', userId)
    
    if (data) {
      setMatches(data)
    }
  }

  const handleLike = async (profile: any) => {
    if (!user) return
    
    const { error } = await supabase
      .from('community_matches')
      .insert({
        user_id: user.id,
        matched_user_id: profile.id,
        status: 'pending'
      })
      .on('*', payload => {
        console.log('Match created:', payload)
      })

    if (error) {
      console.error('Error creating match:', error)
    } else {
      setMatches([...matches, { user_id: user.id, matched_user_id: profile.id }])
    }

    moveToNext()
  }

  const handlePass = () => {
    moveToNext()
  }

  const moveToNext = () => {
    if (currentProfileIndex < mockProfiles.length - 1) {
      setCurrentProfileIndex(currentProfileIndex + 1)
    } else {
      setCurrentProfileIndex(0)
    }
  }

  if (isLoading) {
    return <DashboardLayout><div>Loading...</div></DashboardLayout>
  }

  const currentProfile = mockProfiles[currentProfileIndex]
  const isMatched = matches.some(m => m.matched_user_id === currentProfile.id)

  return (
    <DashboardLayout>
      <div className="space-y-8">
        {/* Header */}
        <div className="flex items-center gap-4">
          <Link href="/dashboard">
            <Button variant="ghost" size="icon">
              <ArrowLeft className="w-5 h-5" />
            </Button>
          </Link>
          <div>
            <h1 className="text-3xl font-bold text-foreground flex items-center gap-2">
              <Users className="w-8 h-8 text-green-500" />
              Find Your Community
            </h1>
            <p className="text-muted-foreground">Connect with others on similar journeys</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Profile Card */}
          <div className="lg:col-span-2">
            <Card className="overflow-hidden">
              <div className="bg-gradient-to-r from-primary/20 to-accent/20 h-48 flex items-center justify-center">
                <div className="text-center">
                  <div className="w-20 h-20 rounded-full bg-primary/30 mx-auto mb-4 flex items-center justify-center">
                    <Users className="w-10 h-10 text-primary" />
                  </div>
                </div>
              </div>

              <CardContent className="pt-6 space-y-6">
                <div>
                  <h2 className="text-3xl font-bold text-foreground mb-2">
                    {currentProfile.fullName}
                  </h2>
                  <p className="text-muted-foreground text-lg">
                    {currentProfile.cancerType} • {currentProfile.stage}
                  </p>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Treatment</p>
                    <p className="font-semibold">{currentProfile.treatment}</p>
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground mb-1">Years Since Diagnosis</p>
                    <p className="font-semibold">{currentProfile.yearsSince} year{currentProfile.yearsSince !== 1 ? 's' : ''}</p>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-2">About</p>
                  <p className="text-foreground">{currentProfile.bio}</p>
                </div>

                <div>
                  <p className="text-sm text-muted-foreground mb-3">Interests</p>
                  <div className="flex flex-wrap gap-2">
                    {currentProfile.interests.map((interest) => (
                      <span
                        key={interest}
                        className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm"
                      >
                        {interest}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="flex gap-4 pt-6">
                  <Button
                    variant="outline"
                    size="lg"
                    onClick={handlePass}
                    className="flex-1"
                  >
                    <X className="w-5 h-5 mr-2" />
                    Pass
                  </Button>
                  <Button
                    size="lg"
                    onClick={() => handleLike(currentProfile)}
                    disabled={isMatched}
                    className="flex-1"
                  >
                    <Heart className="w-5 h-5 mr-2" />
                    {isMatched ? 'Liked!' : 'Connect'}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Matches List */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>Your Connections ({matches.length})</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                {matches.length === 0 ? (
                  <p className="text-muted-foreground text-center py-4">
                    Start connecting with others!
                  </p>
                ) : (
                  matches.map((match, idx) => (
                    <div
                      key={idx}
                      className="p-3 rounded-lg bg-muted hover:bg-muted/80 transition-colors cursor-pointer"
                    >
                      <p className="font-semibold text-sm">
                        {mockProfiles.find(p => p.id === match.matched_user_id)?.fullName}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {match.status === 'pending' ? 'Awaiting Response' : 'Connected'}
                      </p>
                    </div>
                  ))
                )}
              </CardContent>
            </Card>

            <Card className="mt-6 bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
              <CardHeader>
                <CardTitle className="text-base">Finding Your Match</CardTitle>
              </CardHeader>
              <CardContent className="text-sm text-muted-foreground space-y-2">
                <p>We match you with people who:</p>
                <ul className="list-disc list-inside space-y-1">
                  <li>Share similar cancer types</li>
                  <li>Are at comparable treatment stages</li>
                  <li>Have common interests</li>
                  <li>Are looking for support</li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
