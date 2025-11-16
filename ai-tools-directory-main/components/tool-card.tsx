import Link from "next/link"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import { AITool } from "@/lib/supabase/tools"

interface ToolCardProps {
  tool: AITool
}

export default function ToolCard({ tool }: ToolCardProps) {
  return (
    <Link href={`/tool/${tool.slug}`}>
      <Card className="h-full overflow-hidden hover:shadow-md transition-shadow">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md">
              <Image src={tool.logo_url || "/placeholder.svg"} alt={tool.name} fill className="object-cover" />
            </div>
            <div>
              <h3 className="font-medium line-clamp-1">{tool.name}</h3>
              <p className="text-sm text-muted-foreground line-clamp-1 mt-1">{tool.description}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  )
}
