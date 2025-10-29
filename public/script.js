const form = document.querySelector('.join-us-form');

form.addEventListener('submit', handleSubmit);
console.log(form);

////////// 1 спосіб /////////

// function handleSubmit(evt) {
//   evt.preventDefault();
//   const form = evt.target;
//   const formData = {
//     name: form.elements.name.value,
//     email: form.elements.email.value,
//   };

//   const options = {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//     },
//     body: JSON.stringify(formData),
//   };

//   fetch('/api/form', options)
//     .then((response) => {
//       if (!response.ok) {
//         throw new Error(response.status);
//       }
//       return response.json();
//     })
//     .then((user) => {
//       alert('Дані успішно надіслано!');
//       console.log(user);
//       form.reset();
//     })
//     .catch((error) => console.log(error));
// }

////////// 1 спосіб (скорочений, читабельний) /////////

// function handleSubmit(evt) {
//   evt.preventDefault();
//   const form = evt.target;

//   const formData = {
//     name: form.elements.name.value,
//     email: form.elements.email.value,
//   };

//   const options = {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//     },
//     body: JSON.stringify(formData),
//   };

//   fetchData(options)
//     .then((user) => {
//       console.log(user);
//       alert('Дані успішно надіслано!');
//       form.reset();
//     })
//     .catch((error) => {
//       console.error('Помилка при відправці форми:', error);
//       alert('Сталася помилка при відправленні. Спробуйте ще раз.');
//     });
// }

// function fetchData(options) {
//   return fetch('/api/form', options).then((response) => {
//     if (!response.ok) {
//       throw new Error(response.status);
//     }

//     return response.json();
//   });
// }

////////// 2 спосіб /////////

// async function handleSubmit(evt) {
//   evt.preventDefault();
//   const form = evt.target;
//   const formData = {
//     name: form.elements.name.value,
//     email: form.elements.email.value,
//   };

//   const options = {
//     method: 'POST',
//     headers: {
//       'Content-Type': 'application/json',
//     },
//     body: JSON.stringify(formData),
//   };

//   try {
//     const res = await fetch('/api/form', options);
//     if (!res.ok) {
//       throw new Error(res.status);
//     }
//     alert('Дані успішно надіслано!');
//     form.reset();
//   } catch (err) {
//     console.log(err.message);
//   }
// }

////////// 3 спосіб /////////

async function handleSubmit(evt) {
  evt.preventDefault();
  const form = evt.target;
  const formData = {
    name: form.elements.name.value,
    email: form.elements.email.value,
  };
  try {
    const res = await axios.post('/api/form', formData, {
      headers: { 'Content-Type': 'application/json' },
    });
    console.log(res.data);
    alert('Дані успішно надіслано!');
    form.reset();
  } catch (error) {
    console.error('Помилка при відправці форми:', error);
    alert('Сталася помилка при відправленні. Спробуйте ще раз.');
  }
}
