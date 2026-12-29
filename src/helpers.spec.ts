import { UpdateStatus } from './dev-to-git.interface';
import { formatArticlePublishedStatuses } from './helpers';

const formatError = (error: Error) =>
  formatArticlePublishedStatuses([
    { articleId: 1, articleTitle: 'Example', published: false, updateStatus: UpdateStatus.ERROR, error },
  ]);

describe('Article error messages', () => {
  it('includes the validation reason without dumping the response', () => {
    const error = Object.assign(new Error('Response code 422'), {
      body: { error: 'Invalid cover image', article: 'Draft content' },
    });

    const message = formatError(error);
    expect(message).toContain('Response code 422: Invalid cover image');
    expect(message).not.toContain('Draft content');
  });

  it('preserves plain errors', () => {
    expect(formatError(new Error('Offline'))).toContain('Error message: "Offline"');
  });
});
