---
title: Blocks
# Reusable page sections. These files are never pages on their own;
# list them by name under "blocks:" in any page's front matter, or put
# {{< block NAME >}} inside a page's text.
#
# Every block file has:
#   template:   hero | features | video | text | text-image | cta | gallery |
#               team | faq | logos | archive-list | contact
#   title:      heading (optional)
#   background: white | sun | sun-pale | mist | cloud | pink | blush | ice-blue | navy
#   show_when:  [open] / [interest] -> only shown for that application status
# plus template-specific settings (see the comment at the top of
# layouts/_partials/blocks/<template>.html).
cascade:
  build:
    render: never
    list: never
---
