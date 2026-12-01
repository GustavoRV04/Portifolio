type ProjectDetailsProps = {
  params: Promise<{ slug: string }>;
};

export default async function ProjectDetailsPage({ params }: ProjectDetailsProps) {
  const { slug } = await params;
  return <main>Projeto: {slug}</main>;
}
