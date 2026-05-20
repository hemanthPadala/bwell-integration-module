/**
 * Represents a file attachment or binary data.
 * Used for documents, images, or other file content.
 *
 * @category Models
 * @title Attachment
 * @excerpt Represents a file attachment or binary data
 */
export type Attachment = {
    /** MIME type of the attachment */
    contentType: string | null;
    /** The actual data content */
    data: string | null;
    /** URL where the data can be found */
    url: string | null;
    /** Label to display in place of the data */
    title: string | null;
};
