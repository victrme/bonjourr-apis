import { addUnsplashCropToImage, getUnsplashCollectionPhoto, getUnsplashPhoto } from '../shared.ts'
import { unsplashToGeneric } from '../convert.ts'

import type { UnsplashCollectionPhoto, UnsplashImage } from '../types.ts'
import type { Image } from '../../types.ts'

export async function unsplashImagesCollections(url: URL, headers: Headers): Promise<Response> {
	const query = url.searchParams.get('query') ?? ''
	const w = url.searchParams.get('w') ?? '1920'
	const h = url.searchParams.get('h') ?? '1080'

	/*
	 * Duplicate code from bonjourr/store/store-unsplash
	 */

	const collectionPhotoIds: string[] = []
	const chosenIds: string[] = []
	const result: Image[] = []

	// 1. Find all photos from collection

	for (let page = 1; page < 100; page++) {
		const photos: UnsplashCollectionPhoto[] = await getUnsplashCollectionPhoto(query, page)
		const ids = photos.map((photo) => photo.id)

		collectionPhotoIds.push(...ids)

		if (ids.length !== 30) {
			break
		}
	}

	// 2. Extract only 20 photos

	for (let pass = 0; pass < 20; pass++) {
		const max = collectionPhotoIds.length
		const rand = Math.random() * max
		const index = Math.floor(Math.min(Math.max(rand, 0), max))

		chosenIds.push(collectionPhotoIds[index])
	}

	// 3. Fetch photo one by one

	for (const id of chosenIds) {
		const image: UnsplashImage = await getUnsplashPhoto(id)
		const generic: Image = unsplashToGeneric(image)
		const cropped = addUnsplashCropToImage(generic, w, h)

		result.push(cropped)
	}

	// 4. Return photo collection

	return new Response(
		JSON.stringify({ 'unsplash-images-collections': result }),
		{ headers },
	)
}
