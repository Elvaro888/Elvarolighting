/* Keep original navigation destinations and page interactions. */
(()=>{const init=()=>{const header=document.querySelector('body>header');if(!header)return;const old=header.querySelector('.menu'),nav=header.querySelector('nav');if(old&&nav){const menu=old.cloneNode(true);old.replaceWith(menu);menu.setAttribute('aria-expanded','false');menu.addEventListener('click',()=>{const open=nav.classList.toggle('open');menu.setAttribute('aria-expanded',String(open))});header.addEventListener('keydown',e=>{if(e.key==='Escape'){nav.classList.remove('open');menu.setAttribute('aria-expanded','false');header.querySelectorAll('details[open]').forEach(d=>d.open=false)}})}header.querySelectorAll('details').forEach(d=>d.addEventListener('toggle',()=>{if(d.open)header.querySelectorAll('details').forEach(other=>{if(other!==d)other.open=false})}));document.addEventListener('click',e=>{if(!header.contains(e.target))header.querySelectorAll('details[open]').forEach(d=>d.open=false)})};if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init);else init()})();

/* Share the same social destinations across legacy footer layouts. */
(() => {
  const markup = "<div class=\"elvaro-social-links\" role=\"group\" aria-label=\"Follow ELVARO Lighting\"><a href=\"https://www.facebook.com/share/1CMX3zCLtz/?mibextid=wwXIfr\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Facebook (opens in a new tab)\" title=\"Facebook\"><img src=\"/assets/facebook.png\" alt=\"\"></a><a href=\"https://www.instagram.com/verity_luo?gwpx=dnc2cXM5ZzZtbmNy&amp;utm_source=qr\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Instagram (opens in a new tab)\" title=\"Instagram\"><img src=\"/assets/instagram.png\" alt=\"\"></a><a href=\"https://www.linkedin.com/in/verity-luo-55a395442/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"LinkedIn (opens in a new tab)\" title=\"LinkedIn\"><span aria-hidden=\"true\" style=\"display:block;width:36px;height:36px;background-image:url(/assets/social-row.png);background-repeat:no-repeat;background-size:526% 177%;background-position:99.2% 50%\"></span></a><a href=\"https://www.pinterest.com/sualice462/\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"Pinterest (opens in a new tab)\" title=\"Pinterest\"><span aria-hidden=\"true\" style=\"display:block;width:36px;height:36px;background-image:url(/assets/social-row.png);background-repeat:no-repeat;background-size:526% 177%;background-position:74.8% 50%\"></span></a><a href=\"https://www.youtube.com/channel/UC_3N1V33JMWkkHzrxMgSjnA\" target=\"_blank\" rel=\"noopener noreferrer\" aria-label=\"YouTube (opens in a new tab)\" title=\"YouTube\"><img src=\"/assets/youtube.png\" alt=\"\"></a></div>";
  const addFooterLinks = () => {
    document.querySelectorAll('footer').forEach(footer => {
      if (footer.querySelector('.elvaro-social-links')) return;
      const existing = footer.querySelector('.socials, .bl-social-links');
      if (existing) {
        existing.insertAdjacentHTML('beforebegin', markup);
        existing.remove();
      } else {
        footer.insertAdjacentHTML('beforeend', markup);
      }
    });
  };
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addFooterLinks);
  } else {
    addFooterLinks();
  }
})();
