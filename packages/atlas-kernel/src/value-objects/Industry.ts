import { ValueObject } from "./ValueObject.js";
import { IndustryType } from "./IndustryType.js";

interface IndustryProps {
  value: IndustryType;
} 

export class Industry extends ValueObject<IndustryProps> {
  private constructor(props: IndustryProps) {
    super(props);
  }

  public static create(value: IndustryType): Industry {
    return new Industry({
      value,
    });
  }

  public get value(): IndustryType {
    return this.props.value;
  }
}