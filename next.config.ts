import type { NextConfig } from "next";

// GitHub Actions에서 빌드할 때만 저장소 Pages 하위 경로(/ssinternational)를 씀.
// 로컬 개발(npm run dev)에서는 경로가 그대로 루트에 있음.
const isGitHubPages = process.env.GITHUB_ACTIONS === "true";
const repoName = "ssinternational";

const basePath = isGitHubPages ? `/${repoName}` : "";

const nextConfig: NextConfig = {
  // 정적 파일로 내보내서 GitHub Pages에 올릴 수 있게 함
  output: "export",
  trailingSlash: true,
  basePath,
  // 직접 적은 이미지 경로(public 파일)에 붙일 하위 경로
  env: { NEXT_PUBLIC_SITE_BASE: basePath },
  // 정적 내보내기에서는 이미지 최적화 서버가 없으므로 원본 이미지를 그대로 씀
  images: { unoptimized: true },
};

export default nextConfig;
