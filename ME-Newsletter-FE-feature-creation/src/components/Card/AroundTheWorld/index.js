import { Col, Collapse, Dropdown, Row } from "antd";
import React, { useState } from "react";
import ShareIcon from "@/Assest/Card/share.svg";
import copy from "@/Assest/detail/copy.svg";
import linkdin from "@/Assest/detail/linkdin.svg";
import email from "@/Assest/detail/emailDropdown.svg";
import Image from "next/image";
import { DownOutlined } from "@ant-design/icons";
import CollapsePanel from "antd/lib/collapse/CollapsePanel";
function Card({ cardData, iteration }) {
  const [read_more, setread_more] = useState();
  const publish = cardData?.publish.slice(0, 10);
  return (
    <div>
      <Row className="main-container-row">
        <Collapse ghost>
          <CollapsePanel
            showArrow={false}
            header={
              <Row>
                <Col xs={20} className="content">
                  {cardData?.title}
                </Col>
                <Col xs={4} className=" justify-end">
                  {/* <Image src={ShareIcon} /> */}
                  <span className="number">{iteration + 1}</span>
                </Col>

                <Col xs={24} className="space-between mt-12">
                  <a
                    className="read-more"
                    onClick={() =>
                      read_more ? setread_more(false) : setread_more(true)
                    }
                  >
                    {!read_more ? "Read More" : "Read Less"}
                    <DownOutlined />
                  </a>
                  <span className="date">{`${publish} | ${cardData?.time_to_read} min read`}</span>
                </Col>
              </Row>
            }
          >
            {" "}
            <Col
              dangerouslySetInnerHTML={{ __html: `${cardData?.content}` }}
              className=""
            ></Col>
          </CollapsePanel>
        </Collapse>
      </Row>
    </div>
  );
}

export default Card;
