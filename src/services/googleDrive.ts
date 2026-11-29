export interface DriveFile {
  id: string;
  name: string;
  mimeType: string;
  modifiedTime?: string;
  size?: string;
  webViewLink?: string;
  iconLink?: string;
}

export interface DriveListResponse {
  files: DriveFile[];
  nextPageToken?: string;
}

const DRIVE_FILES_URL = 'https://www.googleapis.com/drive/v3/files';
const DRIVE_UPLOAD_URL = 'https://www.googleapis.com/upload/drive/v3/files';

async function handleDriveResponse<T>(res: Response): Promise<T> {
  if (!res.ok) {
    let message = `Google Drive request failed (${res.status})`;
    try {
      const errBody = await res.json();
      if (errBody?.error?.message) {
        message = errBody.error.message;
      }
    } catch {
      // ignore json parse failure
    }
    const err = new Error(message) as Error & { status?: number };
    err.status = res.status;
    throw err;
  }
  if (res.status === 204) {
    return undefined as T;
  }
  return res.json() as Promise<T>;
}

export async function listDriveFiles(
  accessToken: string,
  options?: { query?: string; pageSize?: number }
): Promise<DriveFile[]> {
  const params = new URLSearchParams({
    pageSize: String(options?.pageSize ?? 25),
    orderBy: 'modifiedTime desc',
    fields: 'files(id,name,mimeType,modifiedTime,size,webViewLink,iconLink)',
  });

  const baseFilter = 'trashed = false';
  if (options?.query && options.query.trim()) {
    const escaped = options.query.trim().replace(/'/g, "\\'");
    params.set('q', `${baseFilter} and name contains '${escaped}'`);
  } else {
    params.set('q', baseFilter);
  }

  const res = await fetch(`${DRIVE_FILES_URL}?${params.toString()}`, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  const data = await handleDriveResponse<DriveListResponse>(res);
  return data.files || [];
}

export async function createDriveTextFile(
  accessToken: string,
  name: string,
  content: string,
  mimeType = 'text/plain; charset=utf-8'
): Promise<DriveFile> {
  const boundary = 'suvarn_sakhi_boundary_' + Date.now();
  const metadata = {
    name,
    mimeType: mimeType.startsWith('application/json') ? 'application/json' : 'text/plain',
    description: 'Saved from Suvarn Sakhi Kitchen Companion',
  };

  const body =
    `--${boundary}\r\n` +
    `Content-Type: application/json; charset=UTF-8\r\n\r\n` +
    `${JSON.stringify(metadata)}\r\n` +
    `--${boundary}\r\n` +
    `Content-Type: ${mimeType}\r\n\r\n` +
    `${content}\r\n` +
    `--${boundary}--`;

  const res = await fetch(
    `${DRIVE_UPLOAD_URL}?uploadType=multipart&fields=id,name,mimeType,modifiedTime,size,webViewLink`,
    {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': `multipart/related; boundary=${boundary}`,
      },
      body,
    }
  );

  return handleDriveResponse<DriveFile>(res);
}

export async function updateDriveFileContent(
  accessToken: string,
  fileId: string,
  content: string,
  mimeType = 'application/json; charset=utf-8'
): Promise<DriveFile> {
  const res = await fetch(
    `${DRIVE_UPLOAD_URL}/${encodeURIComponent(fileId)}?uploadType=media&fields=id,name,mimeType,modifiedTime,size,webViewLink`,
    {
      method: 'PATCH',
      headers: {
        Authorization: `Bearer ${accessToken}`,
        'Content-Type': mimeType,
      },
      body: content,
    }
  );

  return handleDriveResponse<DriveFile>(res);
}

export async function downloadDriveTextFile(
  accessToken: string,
  fileId: string,
  mimeType: string
): Promise<string> {
  let url = `${DRIVE_FILES_URL}/${encodeURIComponent(fileId)}?alt=media`;
  if (mimeType === 'application/vnd.google-apps.document') {
    url = `${DRIVE_FILES_URL}/${encodeURIComponent(fileId)}/export?mimeType=text/plain`;
  } else if (mimeType === 'application/vnd.google-apps.spreadsheet') {
    url = `${DRIVE_FILES_URL}/${encodeURIComponent(fileId)}/export?mimeType=text/csv`;
  }

  const res = await fetch(url, {
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });

  if (!res.ok) {
    throw new Error(`Unable to read file content (${res.status})`);
  }
  return res.text();
}

export async function deleteDriveFile(accessToken: string, fileId: string): Promise<void> {
  const res = await fetch(`${DRIVE_FILES_URL}/${encodeURIComponent(fileId)}`, {
    method: 'DELETE',
    headers: {
      Authorization: `Bearer ${accessToken}`,
    },
  });
  await handleDriveResponse<void>(res);
}
