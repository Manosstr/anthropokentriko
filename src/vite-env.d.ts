/// <reference types="vite/client" />

declare module "virtual:content" {
  import type { Content } from "@/content/types"
  const content: Content
  export default content
}
