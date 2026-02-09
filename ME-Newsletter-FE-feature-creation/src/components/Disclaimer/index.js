import { Button, Col, Divider, Row } from "antd";
import React, { useEffect, useState } from "react";
import { useCookies } from "react-cookie";
import { useRouter } from "next/router";
import { withCookies, Cookies } from "react-cookie";
function Disclaimer() {
  const router = useRouter();
  const [data, setCookie] = useCookies();
  const [style, setStyle] = useState({ display: "block" });
  const cookies = new Cookies();

  useEffect(() => {
    cookies.get("user")?.accepted == true
      ? setStyle({ display: "none" })
      : setStyle({ display: "block" });
  }, [data]);

  return (
    <div style={style} className="disclaimer-main-container container">
      <Row>
        <span className="heading mt-20">Disclaimer</span>
      </Row>
      <Row className="divider">
        <Divider />
      </Row>

      <Row>
        <Col xs={24} md={20} className="content">
          The rules of the Bar Council of India prohibit law firms from
          advertising and soliciting work through communication in the public
          domain. This website is meant solely for the purpose of information
          and not for the purpose of advertising. Lakshmikumaran & Sridharan
          does not intend to solicit clients through this website. We do not
          take responsibility for decisions taken by the reader based solelv on
          the information provided in the website. By clicking on
          &apos;ENTER&apos;, the visitor acknowledges that the information
          provided in the website (a) does not amount to advertising or
          solicitation and (b) is meant only for his/her understanding about our
          activities and who we are.
        </Col>
        <Col xs={24} md={4}>
          <Row>
            <Col className="justify-end" xs={14} md={22}>
              <Button
                onClick={() =>
                  setCookie("user", {
                    accepted: true,
                    path: "/",
                    maxAge: 10,
                    sameSite: true,
                  })
                }
                className="agree-btn"
              >
                I Agree
              </Button>
            </Col>
            <Col xs={14} md={22} className="mt-20 justify-end">
              <Button
                onClick={() =>
                  // router.back(),
                  setCookie("user", {
                    accepted: false,
                    path: "",
                  })
                }
                className="exit-btn"
              >
                Exit Site
              </Button>
            </Col>
          </Row>
        </Col>
      </Row>
      <Row className="footer-container">
        <div className="footer">
          By continuing to use this site You consent to the use of cookies on
          vour device as described in our
          <span className="link footer" onClick={() => router.push("/Cookie")}>
            {" "}
            Cookie Policy
          </span>{" "}
        </div>
      </Row>
    </div>
  );
}

export default Disclaimer;
