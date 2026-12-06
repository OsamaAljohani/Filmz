class Validator {
  constructor(title, year) {
    this.msg = '';
    this.title = title;
    this.year = year;
  }

  get title() {
    return this._title;
  }

  set title(value) {
    if (value.length < 2) {
      this.msg = this.msg + 'Title must be at least 2 characters. ';
      return;
    }
    this._title = value;
  }

  get year() {
    return this._year;
  }

  set year(value) {
    if (value != '' && !(value >= 1900 && value <= 2100)) {
      this.msg = this.msg + 'Year must be between 1900 and 2100. ';
      return;
    }
    this._year = value;
  }
}

export default Validator;