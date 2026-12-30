import { Card } from "@/components/ui/Card";
import { Avatar } from "@/components/ui/Avatar";
import { useState } from "react";
import { cn } from "@/lib/cn";


export type PostsFilterType = "recent" | "media" | "liked" | "doomscroll" | "currentUser"

export const PostsFilterSection = () => {
  const [filterType, setFilterType] = useState("recent")

  function handleFilterChange(event: React.MouseEvent<HTMLParagraphElement>) {
    const newFilter = event.currentTarget.getAttribute("aria-label") || "recent"
    console.log(newFilter)
    setFilterType(newFilter)

  }

  return (
    <div className="flex justify-between items-center border-b sm:max-w-155 p-2">
      <p className={cn("foreground p-2 ", filterType === "recent" && "border bg-muted rounded-lg")} onClick={handleFilterChange} aria-label="recent">Recent</p>
      <p className={cn("foreground p-2 ", filterType === "trending" && "border bg-muted rounded-lg")} onClick={handleFilterChange} aria-label="trending">Trending</p>
      <p className={cn("foreground p-2 ", filterType === "liked" && "border bg-muted rounded-lg")} onClick={handleFilterChange} aria-label="liked">Liked</p>
      <p className={cn("foreground p-2 ", filterType === "media" && "border bg-muted rounded-lg")} onClick={handleFilterChange} aria-label="media">Media</p>
    </div>
  )
}

export function HomePage() {
  return (
    <div className="mx-auto px-1">


      <PostsFilterSection />
      <div className=" w-12/12">
        <Card className="w-12/12 sm:max-w-155 border-0 rounded-none p-2 pb-0 mt-2">
          <div className="py-3">
            <div className="inline-flex justify-between gap-2">
              <Avatar src="../../public/5.jpg" name="Henry" className="size-15 text-base" />
              <div>
                <h5>Meribe Henry</h5>
                <p className="text-small">@meribehenry</p>
              </div>
            </div>

            <div className="mt-5 text-base">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi, labore, dolorum perferendis fugit modi voluptatum libero quo blanditiis, autem aut debitis. Quaerat recusandae magnam dolores. Nam maxime optio aliquam incidunt?
            </div>
          </div>
          <hr />
        </Card>
        <Card className="w-12/12 sm:max-w-155 border-0 rounded-none p-2 pb-0">
          <div className="py-3">
            <div className="inline-flex justify-between gap-2">
              <Avatar src="../../public/5.jpg" name="Henry" className="size-15 text-base" />
              <div>
                <h5>Meribe Henry</h5>
                <p className="text-small">@meribehenry</p>
              </div>
            </div>

            <div className="mt-5 text-base">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi, labore, dolorum perferendis fugit modi voluptatum libero quo blanditiis, autem aut debitis. Quaerat recusandae magnam dolores. Nam maxime optio aliquam incidunt?
            </div>
          </div>
          <hr />
        </Card>
        <Card className="w-12/12 sm:max-w-155 border-0 rounded-none p-2 pb-0">
          <div className="py-3">
            <div className="inline-flex justify-between gap-2">
              <Avatar src="../../public/5.jpg" name="Henry" className="size-15 text-base" />
              <div>
                <h5>Meribe Henry</h5>
                <p className="text-small">@meribehenry</p>
              </div>
            </div>

            <div className="mt-5 text-base">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi, labore, dolorum perferendis fugit modi voluptatum libero quo blanditiis, autem aut debitis. Quaerat recusandae magnam dolores. Nam maxime optio aliquam incidunt?
            </div>
          </div>
          <hr />
        </Card>
        <Card className="w-12/12 sm:max-w-155 border-0 rounded-none p-2 pb-0">
          <div className="py-3">
            <div className="inline-flex justify-between gap-2">
              <Avatar src="../../public/5.jpg" name="Henry" className="size-15 text-base" />
              <div>
                <h5>Meribe Henry</h5>
                <p className="text-small">@meribehenry</p>
              </div>
            </div>

            <div className="mt-5 text-base">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi, labore, dolorum perferendis fugit modi voluptatum libero quo blanditiis, autem aut debitis. Quaerat recusandae magnam dolores. Nam maxime optio aliquam incidunt?
            </div>
          </div>
          <hr />
        </Card>
        <Card className="w-12/12 sm:max-w-155 border-0 rounded-none p-2 pb-0">
          <div className="py-3">
            <div className="inline-flex justify-between gap-2">
              <Avatar src="../../public/5.jpg" name="Henry" className="size-15 text-base" />
              <div>
                <h5>Meribe Henry</h5>
                <p className="text-small">@meribehenry</p>
              </div>
            </div>

            <div className="mt-5 text-base">
              Lorem ipsum dolor sit amet consectetur adipisicing elit. Sequi, labore, dolorum perferendis fugit modi voluptatum libero quo blanditiis, autem aut debitis. Quaerat recusandae magnam dolores. Nam maxime optio aliquam incidunt?
            </div>
          </div>
          <hr />
        </Card>
      </div>

    </div>
  )
}

export const Component = HomePage;
