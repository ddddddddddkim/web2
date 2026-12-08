import { useRef, useState } from "react";
import { ArrowIcon } from "./components";

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [preview, setPreview] = useState(null);
  const previewRef = useRef(null);
  function updateField(event) {
    event.target.setCustomValidity("");
    setForm((previous) => ({
      ...previous,
      [event.target.name]: event.target.value,
    }));
    setPreview(null);
  }
  function handleSubmit(event) {
    event.preventDefault();
    const inputs = event.currentTarget.elements;
    for (const name of ["name", "email", "message"]) {
      if (!form[name].trim()) {
        inputs[name].setCustomValidity(
          "공백만 입력할 수 없습니다. 내용을 입력해 주세요.",
        );
        inputs[name].reportValidity();
        return;
      }
    }
    setPreview({
      name: form.name.trim(),
      email: form.email.trim(),
      message: form.message.trim(),
    });
    requestAnimationFrame(() => previewRef.current?.focus());
  }
  return (
    <>
      <section className="page-intro container">
        <p className="eyebrow">YOUR NEXT COFFEE STOP</p>
        <h1>
          Come for a <em>coffee.</em>
        </h1>
        <p>
          이태원의 작은 골목에서 기다리고 있습니다.
          <br />
          편안한 발걸음으로 들러 주세요.
        </p>
        <span className="intro-number" aria-hidden="true">
          SEOUL
          <br />
          ITAEWON
        </span>
      </section>
      <section
        className="contact-content container"
        aria-label="방문 안내 및 문의"
      >
        <div className="contact-grid">
          <div className="visit-details">
            <p className="eyebrow">VISIT DH BREW</p>
            <h2>
              가까이에서 만나는
              <br />
              일상의 여유.
            </h2>
            <dl className="contact-facts">
              <div>
                <dt>
                  01 <span>주소</span>
                </dt>
                <dd>
                  서울특별시 용산구
                  <br />
                  이태원로 23길 12, 1층
                  <small>이태원역 2번 출구에서 도보 5분</small>
                </dd>
              </div>
              <div>
                <dt>
                  02 <span>영업시간</span>
                </dt>
                <dd>
                  화요일–일요일 10:00–22:00
                  <small>라스트오더 21:30 · 월요일 정기휴무</small>
                </dd>
              </div>
              <div>
                <dt>
                  03 <span>연락처</span>
                </dt>
                <dd>
                  02-1234-5678
                  <small>
                    dhbrew@cafe.kr
                    <br />
                    Instagram @dh_brew_itaewon
                  </small>
                </dd>
              </div>
            </dl>
            <div className="directions-note">
              <span>WALK A LITTLE, FIND YOUR COFFEE.</span>
              <p>
                이태원역 2번 출구에서 한강 방향으로 도보 5분,
                <br />
                경리단길 입구 근처에 위치하고 있습니다.
              </p>
              <small>
                주소와 연락처는 수업 과제를 위한 가상의 매장 정보입니다.
              </small>
            </div>
          </div>
          <div className="inquiry-panel">
            <p className="eyebrow">SAY HELLO</p>
            <h2>
              어떤 이야기를
              <br />
              들려주실 건가요?
            </h2>
            <p className="form-intro" id="demo-note">
              아래 양식에서 문의 내용을 작성하고 확인해 보세요.
              <br />
              학습용 미리보기이며 실제 전송되거나 저장되지 않습니다.
            </p>
            <form onSubmit={handleSubmit} aria-describedby="demo-note">
              <div className="field-row">
                <label htmlFor="contact-name">
                  이름 <span aria-hidden="true">필수</span>
                </label>
                <input
                  id="contact-name"
                  name="name"
                  value={form.name}
                  onChange={updateField}
                  required
                  autoComplete="name"
                  maxLength={60}
                  placeholder="이름을 입력해 주세요"
                />
              </div>
              <div className="field-row">
                <label htmlFor="contact-email">
                  이메일 <span aria-hidden="true">필수</span>
                </label>
                <input
                  id="contact-email"
                  name="email"
                  value={form.email}
                  onChange={updateField}
                  type="email"
                  required
                  autoComplete="email"
                  maxLength={120}
                  placeholder="hello@example.com"
                />
              </div>
              <div className="field-row">
                <label htmlFor="contact-message">
                  문의 내용 <span aria-hidden="true">필수</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={updateField}
                  required
                  rows={5}
                  maxLength={1000}
                  placeholder="궁금한 점이나 전하고 싶은 이야기를 적어 주세요"
                  aria-describedby="message-count"
                />
                <small className="character-count" id="message-count">
                  {form.message.length} / 1,000
                </small>
              </div>
              <button
                className="button button-primary form-submit"
                type="submit"
              >
                작성 내용 확인 <ArrowIcon />
              </button>
            </form>
            {preview && (
              <section
                className="inquiry-preview"
                aria-labelledby="preview-title"
                tabIndex={-1}
                ref={previewRef}
              >
                <p className="eyebrow">PREVIEW ONLY</p>
                <h3 id="preview-title">문의 내용 미리보기</h3>
                <dl>
                  <dt>이름</dt>
                  <dd>{preview.name}</dd>
                  <dt>이메일</dt>
                  <dd>{preview.email}</dd>
                  <dt>문의 내용</dt>
                  <dd className="preview-message">{preview.message}</dd>
                </dl>
                <p>
                  작성 내용만 확인했습니다. 실제 문의는 전송되지 않았습니다.
                </p>
              </section>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
