

export default function Contact(){
    return(
        <div className="contact">
            <h1 className="contact-head">Contact</h1>
            <div className="contact-back">
              <form
  action="https://formspree.io/f/xqawedgg"
  method="POST"
>
  <label>
    Your name:
    <input type="name" name="name"/>
  </label>
  <label>
    Your email:
    <input type="email" name="email"/>
  </label>
  <label>
    Your message:
    <textarea name="message"></textarea>
  </label>
  <button type="submit">Send</button>
</form>

<div className="bottom">
<h2>Subscribe to receive daily products of shoes from latest producers</h2>
<button type="submit" className="sub">Subscribe</button>
</div>
            </div>
        </div>
    );
}