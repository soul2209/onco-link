'use client'

import { useEffect, useState } from 'react'
import { useRouter } from 'next/navigation'
import { createClient } from '@/lib/supabase/client'
import { DashboardLayout } from '@/components/dashboard-layout'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { BookOpen, ArrowLeft, Bookmark, ExternalLink, Search } from 'lucide-react'
import Link from 'next/link'
import { Input } from '@/components/ui/input'

// Mock resources
const mockResources = [
  {
    id: '1',
    title: 'Understanding Your Cancer Diagnosis',
    description: 'Comprehensive guide to understanding your cancer type, staging, and treatment options.',
    category: 'Education',
    url: '#',
    type: 'Guide'
  },
  {
    id: '2',
    title: 'Managing Chemotherapy Side Effects',
    description: 'Evidence-based strategies for managing nausea, fatigue, and other common side effects.',
    category: 'Treatment',
    url: '#',
    type: 'Article'
  },
  {
    id: '3',
    title: 'Nutrition During Cancer Treatment',
    description: 'Dietary recommendations and recipes to support your body during cancer care.',
    category: 'Wellness',
    url: '#',
    type: 'Guide'
  },
  {
    id: '4',
    title: 'Mental Health Resources',
    description: 'Support services, counseling options, and strategies for managing anxiety and depression.',
    category: 'Mental Health',
    url: '#',
    type: 'Directory'
  },
  {
    id: '5',
    title: 'Financial Assistance Programs',
    description: 'Information about grants, financial aid, and insurance resources available to cancer patients.',
    category: 'Support',
    url: '#',
    type: 'Guide'
  },
  {
    id: '6',
    title: 'Exercise and Physical Activity',
    description: 'Safe exercise routines and movement practices recommended during and after cancer treatment.',
    category: 'Wellness',
    url: '#',
    type: 'Video Series'
  },
  {
    id: '7',
    title: 'Survivorship Planning',
    description: 'Creating a long-term health plan for life after cancer treatment.',
    category: 'Recovery',
    url: '#',
    type: 'Guide'
  },
  {
    id: '8',
    title: 'Support Group Finder',
    description: 'Locate local and online support groups for your cancer type and experience level.',
    category: 'Community',
    url: '#',
    type: 'Directory'
  }
]

const categories = ['All', 'Education', 'Treatment', 'Wellness', 'Mental Health', 'Support', 'Recovery', 'Community']

export default function Resources() {
  const [user, setUser] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [bookmarks, setBookmarks] = useState<string[]>([])
  
  const router = useRouter()
  const supabase = createClient()

  useEffect(() => {
    const checkAuth = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        router.push('/auth/login')
      } else {
        setUser(user)
        await loadBookmarks(user.id)
      }
      setIsLoading(false)
    }
    checkAuth()
  }, [router, supabase])

  const loadBookmarks = async (userId: string) => {
    const { data } = await supabase
      .from('bookmarks')
      .select('resource_id')
      .eq('user_id', userId)
    
    if (data) {
      setBookmarks(data.map(b => b.resource_id))
    }
  }

  const handleToggleBookmark = async (resourceId: string) => {
    if (!user) return

    if (bookmarks.includes(resourceId)) {
      // Remove bookmark
      const { error } = await supabase
        .from('bookmarks')
        .delete()
        .eq('user_id', user.id)
        .eq('resource_id', resourceId)

      if (!error) {
        setBookmarks(bookmarks.filter(id => id !== resourceId))
      }
    } else {
      // Add bookmark
      const { error } = await supabase
        .from('bookmarks')
        .insert({
          user_id: user.id,
          resource_id: resourceId
        })

      if (!error) {
        setBookmarks([...bookmarks, resourceId])
      }
    }
  }

  if (isLoading) {
    return <DashboardLayout><div>Loading...</div></DashboardLayout>
  }

  const filteredResources = mockResources.filter(resource => {
    const matchesCategory = selectedCategory === 'All' || resource.category === selectedCategory
    const matchesSearch = resource.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          resource.description.toLowerCase().includes(searchQuery.toLowerCase())
    return matchesCategory && matchesSearch
  })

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
              <BookOpen className="w-8 h-8 text-purple-500" />
              Resource Library
            </h1>
            <p className="text-muted-foreground">Trusted information to support your journey</p>
          </div>
        </div>

        {/* Search */}
        <div className="flex gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-3 top-3 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search resources..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        {/* Category Filter */}
        <div className="flex gap-2 flex-wrap">
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-4 py-2 rounded-full transition-colors ${
                selectedCategory === category
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-muted hover:bg-muted/80 text-foreground'
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredResources.map((resource) => (
            <Card key={resource.id} className="flex flex-col hover:border-primary/50 transition-colors">
              <CardHeader>
                <div className="flex items-start justify-between gap-4">
                  <div className="flex-1">
                    <div className="text-xs font-semibold text-primary mb-2 uppercase">
                      {resource.category}
                    </div>
                    <CardTitle className="text-lg">{resource.title}</CardTitle>
                  </div>
                  <button
                    onClick={() => handleToggleBookmark(resource.id)}
                    className="flex-shrink-0 transition-colors"
                  >
                    <Bookmark
                      className={`w-5 h-5 ${
                        bookmarks.includes(resource.id)
                          ? 'fill-primary text-primary'
                          : 'text-muted-foreground hover:text-primary'
                      }`}
                    />
                  </button>
                </div>
              </CardHeader>
              <CardContent className="flex-1 flex flex-col">
                <p className="text-sm text-muted-foreground flex-1 mb-4">
                  {resource.description}
                </p>
                <div className="flex items-center justify-between pt-4 border-t border-border/40">
                  <span className="text-xs text-muted-foreground">{resource.type}</span>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-2"
                  >
                    Read More
                    <ExternalLink className="w-4 h-4" />
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        {filteredResources.length === 0 && (
          <Card>
            <CardContent className="pt-12 pb-12">
              <div className="text-center text-muted-foreground">
                <BookOpen className="w-12 h-12 mx-auto mb-4 opacity-50" />
                <p>No resources found matching your search.</p>
              </div>
            </CardContent>
          </Card>
        )}
      </div>
    </DashboardLayout>
  )
}
