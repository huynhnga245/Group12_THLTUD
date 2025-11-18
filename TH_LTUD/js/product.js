// product.js - handle star selection and reviews (local demo)
let currentStar = 5;
const reviews = [
  {author:'Nguyễn An', star:5, text:'Pizza rất ngon, giao hàng nhanh!'},
  {author:'Lê Bình', star:4, text:'Vỏ giòn, topping ổn.'}
];

function renderReviews(){
  const list = document.getElementById('reviewList');
  if(!list) return;
  list.innerHTML = '';
  reviews.forEach(r=>{
    const d = document.createElement('div');
    d.className = 'review-item';
    d.innerHTML = `<p><strong>${r.author}</strong> ${'★'.repeat(r.star)}${'☆'.repeat(5-r.star)}</p><p>${r.text}</p>`;
    list.appendChild(d);
  });
}

document.addEventListener('DOMContentLoaded',()=>{
  renderReviews();
  const starPicker = document.getElementById('starPicker');
  if(starPicker){
    starPicker.addEventListener('click', e=>{
      if(e.target.tagName==='BUTTON'){
        currentStar = Number(e.target.dataset.star || 5);
        // update UI
        Array.from(starPicker.children).forEach(btn=>{
          btn.textContent = Number(btn.dataset.star) <= currentStar ? '★' : '☆';
        });
      }
    });
  }
  const send = document.getElementById('sendReview');
  if(send){
    send.addEventListener('click', ()=>{
      const text = document.getElementById('reviewText').value.trim();
      if(!text){ alert('Viết đánh giá trước khi gửi'); return; }
      reviews.unshift({author:'Bạn (demo)', star:currentStar, text});
      document.getElementById('reviewText').value='';
      currentStar = 5;
      renderReviews();
      alert('Gửi đánh giá thành công (demo).');
    });
  }
});