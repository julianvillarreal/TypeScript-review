import type { GitAPIResponse } from '../data/gyphy.response'; 

const API_KEY = '8UtnhgFNi7FqxLb0Fm3c3SllWMegNXU7';

const myRequest = fetch(
  `https://api.giphy.com/v1/stickers/random?api_key=${API_KEY}&tag=&rating=g`
);

// myRequest
//   .then( (response) => {
//     response.json().then( (data) => console.log(data))
//   })
//   .catch( (error) => {
//     console.error(error)
//   })


const createImgOnDOM = (imgUrl:string) => {
  const imgElement = document.createElement('img');
  imgElement.src = imgUrl

  document.body.append(imgElement)
}

myRequest
  .then( (response) => response.json()
  .then( ({ data }: GitAPIResponse) => {    
    const imageUrl = data.images.original.url
    createImgOnDOM(imageUrl)
  }))
  .catch( (error) => {
    console.error(error)
  })