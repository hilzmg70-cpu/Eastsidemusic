
import Head from "next/head";
import { getTrack } from "@/lib/wordpress";

export default function Track({ track }: any) {
  return (
    <>
      <Head>
        <title>{track.title.rendered} | EastSide Music</title>
        <meta name="description" content={`Download ${track.title.rendered}`} />
      </Head>
      <h1>{track.title.rendered}</h1>
      <audio controls src={track.acf.audio_file} />
      <a className="download-btn"
        href={`https://linkvertise.com/YOURID?url=${track.acf.download_url}`}>
        Download MP3
      </a>
    </>
  );
}

export async function getServerSideProps({ params }: any) {
  const track = await getTrack(params.slug);
  return { props: { track } };
}
