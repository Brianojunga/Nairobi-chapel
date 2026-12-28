import { useRef, useState } from 'react'
import DriftWall from '../components/reactbits/DriftWall'
import { ButtonLink } from '../components/ui/Button'
import IconButton from '../components/ui/IconButton'
import Photo from '../components/ui/Photo'
import RisingText from '../components/ui/RisingText'
import { photos, type ChurchPhoto } from '../content/photos'
import { links } from '../content/site'
import { usePageMeta } from '../lib/usePageMeta'

const album: ChurchPhoto[] = Object.values(photos)

export default function Gallery() {
  usePageMeta('Photos', 'Photos from a Sunday at Nairobi Chapel Embakasi, October 2025.')
  const viewer = useRef<HTMLDialogElement>(null)
  const [open, setOpen] = useState(0)
  const show = (index: number) => {
    setOpen(index)
    viewer.current?.showModal()
  }
  const step = (by: number) => setOpen(index => (index + by + album.length) % album.length)

  return (
    <div className="bg-night text-white">
      <section className="relative isolate flex h-svh min-h-[34rem] flex-col justify-end">
        <DriftWall photos={album} onSelect={photo => show(album.indexOf(photo))} className="absolute inset-0 -z-10" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-linear-to-t from-night via-night/30 via-40% to-transparent" />
        <div className="wrap pointer-events-none pb-14 max-lg:text-center md:pb-16">
          <h1 className="text-4xl"><RisingText text="One Sunday in October" /></h1>
          <p className="mt-3">Rubani House, 12 October 2025.</p>
          <ButtonLink to={links.photoAlbum} className="pointer-events-auto mt-6">Full album</ButtonLink>
        </div>
      </section>

      <h2 className="wrap pt-10 pb-8 text-2xl max-lg:text-center">Every photo</h2>
      <div className="columns-2 gap-3 px-3 pb-3 lg:columns-4 lg:gap-4 lg:px-5 lg:pb-5">
        {album.map((photo, index) => (
          <button
            key={photo.file}
            type="button"
            aria-label={`Enlarge: ${photo.alt}`}
            onClick={() => show(index)}
            className="group mb-3 block w-full break-inside-avoid overflow-hidden rounded-card lg:mb-4"
          >
            <Photo photo={photo} sizes="(min-width: 1024px) 25vw, 50vw" className="h-auto w-full transition-transform duration-500 group-hover:scale-105" />
          </button>
        ))}
      </div>

      <dialog
        ref={viewer}
        aria-label="Photo viewer"
        onKeyDown={event => {
          if (event.key === 'ArrowRight') step(1)
          if (event.key === 'ArrowLeft') step(-1)
        }}
        className="m-0 h-dvh max-h-none w-full max-w-none bg-night text-white"
      >
        <div className="flex h-full flex-col p-3 md:p-6">
          <div className="flex items-center justify-between">
            <p>{open + 1} of {album.length}</p>
            <IconButton icon="close" label="Close the photo" onClick={() => viewer.current?.close()} />
          </div>
          <div className="flex min-h-0 flex-1 items-center justify-center">
            <Photo key={album[open].file} photo={album[open]} sizes="100vw" className="max-h-full w-auto rounded-card !bg-transparent !object-contain" />
          </div>
          <div className="flex items-center justify-between gap-4 pt-3">
            <IconButton icon="arrow" label="Previous photo" onClick={() => step(-1)} className="rotate-180 hover:text-accent" />
            <p aria-live="polite" className="text-center">{album[open].alt}</p>
            <IconButton icon="arrow" label="Next photo" onClick={() => step(1)} />
          </div>
        </div>
      </dialog>
    </div>
  )
}
