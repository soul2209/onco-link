'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Heart, ArrowLeft } from 'lucide-react'
import Link from 'next/link'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, BarChart, Bar } from 'recharts'

export default function HealthCheckIn() {
  const [user, setUser] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [checkIns, setCheckIns] = useState<any[]>([])
  
  const [moodRating, setMoodRating] = useState(3)
  const [energyLevel, setEnergyLevel] = useState(3)
  const [painLevel, setPainLevel] = useState(3)
  const [symptoms, setSymptoms] = useState<string[]>([])
  const [notes, setNotes] = useState('')
  
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/auth/login')
      } else {
        setUser(user)
        await loadCheckIns(user.id)
      }
      setIsLoading(false)
    }
    checkAuth()
  }, [router, supabase])

  const loadCheckIns = async (userId: string) => {
    const { data } = await supabase
      .from('health_checkins')
      .select('*')
      .eq('user_id', userId)
      .order('created_at', { ascending: true })
      .limit(30)
    
    if (data) {
      setCheckIns(data)
    }
  }

  const handleSaveCheckIn = async () => {
    if (!user) return
    
    setIsSaving(true)
    const { data, error } = await supabase
      .from('health_checkins')
      .insert({
        user_id: user.id,
        mood_rating: moodRating,
        energy_level: energyLevel,
        pain_level: painLevel,
        symptoms: symptoms.length > 0 ? symptoms : null,
        notes: notes || null,
      })
      .select()

    if (error) {
      console.error('Error saving check-in:', error)
    } else {
      setMoodRating(3)
      setEnergyLevel(3)
      setPainLevel(3)
      setSymptoms([])
      setNotes('')
      await loadCheckIns(user.id)
    }
    setIsSaving(false)
  }

  if (isLoading) {
    return <DashboardLayout><div>Loading...</div></DashboardLayout>
  }

  const commonSymptoms = [
    'Fatigue',
    'Nausea',
    'Pain',
    'Sleep Issues',
    'Anxiety',
    'Appetite Change',
    'Brain Fog',
    'Headache'
  ]

  const chartData = checkIns.slice(-14).map((checkin: any) => ({
    date: new Date(checkin.created_at).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    mood: checkin.mood_rating,
    energy: checkin.energy_level,
    pain: checkin.pain_level,
  }))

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
              <Heart className="w-8 h-8 text-red-500" />
              Daily Health Check-in
            </h1>
            <p className="text-muted-foreground">Track your wellbeing and identify patterns</p>
          </div>
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          {/* Check-in Form */}
          <div className="lg:col-span-1">
            <Card>
              <CardHeader>
                <CardTitle>How are you feeling today?</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Mood Rating */}
                <div className="space-y-2">
                  <Label className="text-base font-semibold">Mood: {moodRating}/5</Label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((rating) => (
                      <button
                        key={rating}
                        onClick={() => setMoodRating(rating)}
                        className={`w-10 h-10 rounded-lg transition-all ${
                          moodRating === rating
                            ? 'bg-blue-500 text-white'
                            : 'bg-muted hover:bg-muted/80'
                        }`}
                      >
                        {rating}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Energy Level */}
                <div className="space-y-2">
                  <Label className="text-base font-semibold">Energy: {energyLevel}/5</Label>
                  <div className="flex gap-2">
                    {[1, 2, 3, 4, 5].map((level) => (
                      <button
                        key={level}
                        onClick={() => setEnergyLevel(level)}
                        className={`w-10 h-10 rounded-lg transition-all ${
                          energyLevel === level
                            ? 'bg-green-500 text-white'
                            : 'bg-muted hover:bg-muted/80'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Pain Level */}
                <div className="space-y-2">
                  <Label className="text-base font-semibold">Pain: {painLevel}/10</Label>
                  <input
                    type="range"
                    min="0"
                    max="10"
                    value={painLevel}
                    onChange={(e) => setPainLevel(Number(e.target.value))}
                    className="w-full"
                  />
                </div>

                {/* Symptoms */}
                <div className="space-y-2">
                  <Label className="text-base font-semibold">Symptoms</Label>
                  <div className="grid grid-cols-2 gap-2">
                    {commonSymptoms.map((symptom) => (
                      <button
                        key={symptom}
                        onClick={() => {
                          if (symptoms.includes(symptom)) {
                            setSymptoms(symptoms.filter(s => s !== symptom))
                          } else {
                            setSymptoms([...symptoms, symptom])
                          }
                        }}
                        className={`px-3 py-2 rounded-lg text-sm transition-all ${
                          symptoms.includes(symptom)
                            ? 'bg-primary text-primary-foreground'
                            : 'bg-muted hover:bg-muted/80'
                        }`}
                      >
                        {symptom}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes">Additional Notes</Label>
                  <Textarea
                    id="notes"
                    placeholder="Any other thoughts or observations..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="h-24"
                  />
                </div>

                <Button
                  onClick={handleSaveCheckIn}
                  disabled={isSaving}
                  className="w-full"
                >
                  {isSaving ? 'Saving...' : 'Save Check-in'}
                </Button>
              </CardContent>
            </Card>
          </div>

          {/* Charts */}
          <div className="lg:col-span-2 space-y-6">
            {chartData.length > 0 ? (
              <>
                <Card>
                  <CardHeader>
                    <CardTitle>Mood & Energy Trend (Last 14 days)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <LineChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Legend />
                        <Line type="monotone" dataKey="mood" stroke="#3b82f6" name="Mood" />
                        <Line type="monotone" dataKey="energy" stroke="#10b981" name="Energy" />
                      </LineChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Pain Level (Last 14 days)</CardTitle>
                  </CardHeader>
                  <CardContent>
                    <ResponsiveContainer width="100%" height={300}>
                      <BarChart data={chartData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="date" />
                        <YAxis />
                        <Tooltip />
                        <Bar dataKey="pain" fill="#ef4444" name="Pain Level" />
                      </BarChart>
                    </ResponsiveContainer>
                  </CardContent>
                </Card>
              </>
            ) : (
              <Card>
                <CardContent className="pt-6">
                  <p className="text-muted-foreground text-center py-12">
                    Start logging check-ins to see your health trends and patterns.
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}
