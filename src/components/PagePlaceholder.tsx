type Props = {
  title: string;
  path: string;
  description?: string;
};

// 골격 단계의 공통 빈 페이지. 실제 콘텐츠가 준비되면 각 page.tsx에서 교체한다.
export default function PagePlaceholder({ title, path, description }: Props) {
  return (
    <main className="page">
      <p className="page__path">{path}</p>
      <h1 className="page__title">{title}</h1>
      <p className="page__desc">{description ?? "콘텐츠 준비 중입니다."}</p>
    </main>
  );
}
