interface SectionImgText {
  about: string;
  title: string;
  desc: string;
  img: string;
}

const DetailsBlock: React.FC<SectionImgText> = ({
  about,
  title,
  desc,
  img,
}) => {
  return (
    <div>
      <div className="wrapper80">
        <div className="section2Container">
          <div className="textContainer-DetailsBlock">
            <p>{about}</p>
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
          <div className="imgContainer">
            <img src={img} alt="" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailsBlock;
