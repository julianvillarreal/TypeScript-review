import type { GitAPIResponse } from '../data/gyphy.response'; 

const API_KEY = '8UtnhgFNi7FqxLb0Fm3c3SllWMegNXU7';

const createImgOnDOM = (imgUrl:string) => {
  const imgElement = document.createElement('img');
  imgElement.src = imgUrl

  document.body.append(imgElement)
}

const getRamdonGifUrl = async(): Promise<string> => {

  const response = await fetch(
    `https://api.giphy.com/v1/stickers/random?api_key=${API_KEY}&tag=&rating=g`
  );

  const { data } = (await response.json()) as GitAPIResponse

  return data.images.original.url;
}

// getRamdonGifUrl()
//   .then((url) => createImgOnDOM(url));


getRamdonGifUrl().then(createImgOnDOM);