class Mail2 {
    constructor(
        from,
        to,
        cc = [],
        bcc = [],
        mailId,
        variables = [],
        attachments = [],
        attachmentsContents = [],
        subject,
        body
    ) {
        this._from = from;
        this._to = to;
        this._cc = cc;
        this._bcc = bcc;
        this._mailId = mailId;
        this._variables = variables;
        this._attachments = attachments;
        this._attachmentsContents = attachmentsContents;
        this._subject = subject;
        this._body = body;
    }

    get from() {
        return this._from;
    }

    set from(value) {
        this._from = value;
    }

    get to() {
        return this._to;
    }

    set to(value) {
        this._to = value;
    }

    get cc() {
        return this._cc;
    }

    set cc(value) {
        this._cc = value;
    }

    get bcc() {
        return this._bcc;
    }

    set bcc(value) {
        this._bcc = value;
    }

    get mailId() {
        return this._mailId;
    }

    set mailId(value) {
        this._mailId = value;
    }

    get variables() {
        return this._variables;
    }

    set variables(value) {
        this._variables = value;
    }

    get attachments() {
        return this._attachments;
    }

    set attachments(value) {
        this._attachments = value;
    }

    get attachmentsContents() {
        return this._attachmentsContents;
    }

    set attachmentsContents(value) {
        this._attachmentsContents = value;
    }

    get subject() {
        return this._subject;
    }

    set subject(value) {
        this._subject = value;
    }

    get body() {
        return this._body;
    }

    set body(value) {
        this._body = value;
    }
}