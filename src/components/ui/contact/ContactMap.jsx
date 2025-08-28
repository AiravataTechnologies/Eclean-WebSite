export default function ContactMap() {
  return (
    <section className="contact-map-sec">
      <div className="container-fluid px-0">
        <div className="row">
          <div className="col">
            <div className="contact-map-location">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3988.7892234567891!2d103.8965!3d1.3521!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x31da19c1c1c1c1c1%3A0x1234567890abcdef!2s24%20Ean%20Kiam%20Pl%2C%20Singapore%20429115!5e0!3m2!1sen!2ssg!4v1680634171309!5m2!1sen!2ssg"
                width="100%"
                height={650}
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}