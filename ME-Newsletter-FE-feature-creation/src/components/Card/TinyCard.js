import { Col, Dropdown, Row } from "antd";
import Image from "next/image";
import React from "react";
import img from "../../Assest/Card/SmallCard/tiny.svg";
import Share from "@/Assest/detail/share.svg";
import { useRouter } from "next/router";
import copy from "@/Assest/detail/copy.svg";
import linkdin from "@/Assest/detail/linkdin.svg";
import email from "@/Assest/detail/emailDropdown.svg";
const imagepath = "http://20.193.153.222:8000";
function TinyCard({ showNum, color, read_more, data, iteration, share }) {
  const router = useRouter();
  const style = {
    fontFamily: "Helvetica Neue",
    fontStyle: "normal",
    fontWeight: 700,
    fontSize: "12px",
    lineHeight: "15px",
    color: "#0E0D5C",
  };
  const items = [
    {
      label: (
        <span
          style={style}
          onClick={() => navigator.clipboard.writeText(data?.slug)}
        >
          <Image src={copy} className="m-10" />
          <span>Copy Link</span>
        </span>
      ),
      key: "0",
    },
    {
      label: (
        <a
          href="mailto:email@example.com"
          target="_blank"
          rel="noreferrer"
          style={style}
        >
          <Image src={email} className="m-10" />
          <span>Send Mail</span>
        </a>
      ),
      key: "1",
    },
    {
      label: (
        <a
          target="_blank"
          rel="noreferrer"
          href="https://www.linkedin.com/sharing/share-offsite/?url=http://www.wikipedia.org/"
          style={style}
        >
          <Image src={linkdin} className="m-10" />
          Share on Linkedin
        </a>
      ),
      key: "3",
    },
  ];
  return (
    <div className="tiny-card-main-container">
      <Row
        className="main-row"
        gutter={20}
        style={{ backgroundColor: `${color ? "white" : ""}` }}
      >
        <Col xs={7}>
          <img
            onClick={() => router.push(`/practical/${data?.slug}`)}
            src={`${imagepath}/media/practical/pexels-aleksandar-pasaric-2115367.jpg`}
            width={120}
            height={120}
            className="image-practical-card"
          />
        </Col>
        <Col xs={17} className="">
          <Col xs={24} className="space-between">
            <Row gutter={30}>
              <Col
                xs={20}
                className="heading"
                onClick={() => router.push(`${router.asPath}/${data?.slug}`)}
              >
                {data?.title}
              </Col>
              <Col
                xs={4}
                style={{ display: showNum ? "none" : "block" }}
                className="justify-end"
              >
                {share ? (
                  <Dropdown trigger={["click"]} menu={{ items }}>
                    <Image src={Share} />
                  </Dropdown>
                ) : (
                  <span className="number">{iteration + 1}</span>
                )}
              </Col>
            </Row>
          </Col>
          <Col xs={24} className="space-between">
            {data?.region ? <span className="region">{data?.region}</span> : ""}
            <span className="date">{`${data?.publish.slice(0, 10)} | ${
              data?.time_to_read
            } min read`}</span>
          </Col>
          <Col xs={0} lg={24} className="content mt-8">
            {data?.description}
          </Col>
          <Col
            xs={0}
            md={12}
            className="read-more mt-12"
            style={{ display: `${read_more ? "none" : ""}` }}
          >
            <a
              className="read-more"
              onClick={() => router.push(`/practical/${data?.slug}`)}
            >
              READ MORE
            </a>
          </Col>
        </Col>
      </Row>
    </div>
  );
}

export default TinyCard;
